"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase-browser"
import type { User } from "@supabase/supabase-js"
import { Loader2 } from "lucide-react"

interface AuthGuardProps {
  children: React.ReactNode
  requireAuth?: boolean
  requireVerification?: boolean
  allowedRoles?: string[]
}

export function AuthGuard({ children, requireAuth = true, requireVerification = true, allowedRoles }: AuthGuardProps) {
  const [user, setUser] = useState<User | null>(null)
  const [profile, setProfile] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser()
        setUser(user)

        if (user && requireAuth) {
          // Fetch user profile
          const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single()

          setProfile(profile)

          // Check verification status
          if (requireVerification && profile?.verified_status !== "approved") {
            router.push("/verify")
            return
          }

          // Check role permissions
          if (allowedRoles && !allowedRoles.includes(profile?.role)) {
            router.push("/dashboard")
            return
          }

          // Check onboarding completion
          if (profile?.verified_status === "approved" && !profile?.onboarding_completed) {
            router.push("/onboarding")
            return
          }
        } else if (requireAuth && !user) {
          router.push("/auth/login")
          return
        }
      } catch (error) {
        console.error("Auth check failed:", error)
        if (requireAuth) {
          router.push("/auth/login")
        }
      } finally {
        setLoading(false)
      }
    }

    checkAuth()

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === "SIGNED_OUT" && requireAuth) {
        router.push("/auth/login")
      } else if (event === "SIGNED_IN" && session?.user) {
        setUser(session.user)
        checkAuth()
      }
    })

    return () => subscription.unsubscribe()
  }, [requireAuth, requireVerification, allowedRoles, router, supabase])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  if (requireAuth && !user) {
    return null
  }

  return <>{children}</>
}
