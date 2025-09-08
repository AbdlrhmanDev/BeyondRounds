import { createServerClient } from "@supabase/ssr"
import { type NextRequest, NextResponse } from "next/server"
import { cookies } from "next/headers"
import { mockAuthUsers } from "@/lib/mock-data"

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    const mockUser = mockAuthUsers.find((user) => user.email === email && user.password === password)
    if (mockUser) {
      // Create demo session
      const cookieStore = await cookies()
      cookieStore.set("demo-user", JSON.stringify(mockUser), {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        maxAge: 60 * 60 * 24 * 7, // 7 days
      })

      return NextResponse.json({
        success: true,
        user: mockUser,
        redirect:
          mockUser.verification_status === "approved"
            ? mockUser.onboarding_completed
              ? "/dashboard"
              : "/onboarding"
            : "/verify",
      })
    }

    const cookieStore = await cookies()
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() {
            return cookieStore.getAll()
          },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options))
          },
        },
      },
    )

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    // Check if user has completed onboarding
    const { data: profile } = await supabase
      .from("profiles")
      .select("is_verified, city, specialty, gender")
      .eq("id", data.user.id)
      .single()

    let redirectPath = "/dashboard"
    
    if (profile) {
      if (!profile.is_verified) {
        redirectPath = "/verify"
      } else if (!profile.city || !profile.specialty || !profile.gender) {
        redirectPath = "/onboarding"
      }
    } else {
      // Profile doesn't exist, redirect to onboarding
      redirectPath = "/onboarding"
    }

    return NextResponse.json({ 
      success: true, 
      user: data.user,
      redirect: redirectPath
    })
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
