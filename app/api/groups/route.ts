import { createServerClient } from "@supabase/ssr"
import { type NextRequest, NextResponse } from "next/server"
import { cookies } from "next/headers"
import { mockGroups } from "@/lib/mock-data"

export async function GET(request: NextRequest) {
  try {
    const cookieStore = await cookies()

    const demoUser = cookieStore.get("demo-user")
    if (demoUser) {
      return NextResponse.json(mockGroups)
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

    const { data: groups } = await supabase
      .from("group_members")
      .select(`
        groups (
          id,
          name,
          theme,
          created_at,
          group_members (
            profiles (
              id,
              first_name,
              last_name,
              specialty,
              avatar_url
            )
          )
        )
      `)
      .eq("user_id", user.id)

    return NextResponse.json(groups)
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const { name, theme, member_ids } = await request.json()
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

    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { data: group, error } = await supabase.from("groups").insert({ name, theme }).select().single()

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    const memberInserts = member_ids.map((member_id: string) => ({
      group_id: group.id,
      user_id: member_id,
    }))

    await supabase.from("group_members").insert(memberInserts)

    return NextResponse.json(group)
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
