"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase-browser"
import type { User } from "@supabase/supabase-js"

interface Profile {
  id: string
  first_name: string
  last_name: string
  email: string
  city?: string
  specialty?: string
  interests?: string[]
  verified_status: "pending" | "approved" | "rejected"
  onboarding_completed: boolean
  role: "user" | "admin"
  created_at: string
  updated_at: string
}

export function useProfile() {
  const [user, setUser] = useState<User | null>(null)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const supabase = createClient()

  useEffect(() => {
    const getProfile = async () => {
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser()
        setUser(user)

        if (user) {
          const { data: profile, error } = await supabase.from("profiles").select("*").eq("id", user.id).single()

          if (error) {
            // If profile doesn't exist, create one
            if (error.code === "PGRST116") {
              const { data: newProfile, error: createError } = await supabase
                .from("profiles")
                .insert({
                  id: user.id,
                  email: user.email!,
                  first_name: user.user_metadata?.first_name || "",
                  last_name: user.user_metadata?.last_name || "",
                  verified_status: "pending",
                  onboarding_completed: false,
                  role: "user",
                })
                .select()
                .single()

              if (createError) {
                setError(createError.message)
              } else {
                setProfile(newProfile)
              }
            } else {
              setError(error.message)
            }
          } else {
            setProfile(profile)
          }
        }
      } catch (err) {
        setError("Failed to load profile")
      } finally {
        setLoading(false)
      }
    }

    getProfile()

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_OUT") {
        setUser(null)
        setProfile(null)
      } else if (event === "SIGNED_IN" && session?.user) {
        setUser(session.user)
        getProfile()
      }
    })

    return () => subscription.unsubscribe()
  }, [supabase])

  const updateProfile = async (updates: Partial<Profile>) => {
    if (!user) return { error: "No user logged in" }

    const { data, error } = await supabase.from("profiles").update(updates).eq("id", user.id).select().single()

    if (!error && data) {
      setProfile(data)
    }

    return { data, error }
  }

  const signOut = async () => {
    const { error } = await supabase.auth.signOut()
    if (!error) {
      setUser(null)
      setProfile(null)
    }
    return { error }
  }

  return {
    user,
    profile,
    loading,
    error,
    updateProfile,
    signOut,
    isAuthenticated: !!user,
    isVerified: profile?.verified_status === "approved",
    isOnboardingComplete: profile?.onboarding_completed || false,
    isAdmin: profile?.role === "admin",
  }
}
