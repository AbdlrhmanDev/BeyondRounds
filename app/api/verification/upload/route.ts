import { createServerClient } from "@supabase/ssr"
import { type NextRequest, NextResponse } from "next/server"
import { cookies } from "next/headers"

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get("file") as File
    const cookieStore = await cookies()

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 })
    }

    const demoUser = cookieStore.get("demo-user")
    if (demoUser) {
      // Simulate file upload for demo
      await new Promise((resolve) => setTimeout(resolve, 2000))
      return NextResponse.json({
        success: true,
        message: "Verification document uploaded successfully (demo mode)",
      })
    }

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

    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const fileName = `${user.id}-${Date.now()}-${file.name}`
    const { data, error } = await supabase.storage.from("verification-documents").upload(fileName, file)

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    // Update profile with verification status
    await supabase
      .from("profiles")
      .update({
        verification_status: "pending",
        verification_document: data.path,
        is_verified: false, // Keep backward compatibility
      })
      .eq("id", user.id)

    return NextResponse.json({ success: true, path: data.path })
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
