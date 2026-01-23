import { createServerClient } from "@supabase/ssr"
import { BACKEND_MODE } from "@/lib/config"
import { NextResponse, type NextRequest } from "next/server"

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  })

  // Only initialize Supabase if in Supabase mode AND vars exist
  const hasSupabaseEnv = process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  const isSupabaseMode = BACKEND_MODE === "supabase"

  if (isSupabaseMode && hasSupabaseEnv) {
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() {
            return request.cookies.getAll()
          },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
            supabaseResponse = NextResponse.next({
              request,
            })
            cookiesToSet.forEach(({ name, value, options }) => supabaseResponse.cookies.set(name, value, options))
          },
        },
      },
    )

    const {
      data: { user: supabaseUser },
    } = await supabase.auth.getUser()

    request.headers.set("x-supabase-user", supabaseUser ? "true" : "false")
  }


  // Protected routes that require authentication
  const protectedPaths = [
    "/dashboard",
    "/admin",
    "/organizations/create",
    "/events/create",
    "/announcements/create",
    "/news/create",
    "/notifications",
  ]
  const isProtectedPath = protectedPaths.some((path) => request.nextUrl.pathname.startsWith(path))

  // Auth Check Logic
  let paramsAuthenticated = false

  if (BACKEND_MODE === "supabase") {
    // Supabase Auth
    const isSupabaseAuthenticated = request.headers.get("x-supabase-user") === "true"
    paramsAuthenticated = isSupabaseAuthenticated
  } else if (BACKEND_MODE === "dummy") {
    // Dummy Auth
    const dummySession = request.cookies.get("dummy_session")
    paramsAuthenticated = !!dummySession
  } else {
    // API Mode (Client-side token)
    // Middleware cannot check localStorage, so we pass through and let client handle 401
    paramsAuthenticated = true
  }

  if (isProtectedPath && !paramsAuthenticated && !request.nextUrl.pathname.startsWith("/auth")) {
    const url = request.nextUrl.clone()
    url.pathname = "/auth/login"
    return NextResponse.redirect(url)
  }

  return supabaseResponse
}
