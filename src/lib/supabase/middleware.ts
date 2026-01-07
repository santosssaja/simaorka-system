import { createServerClient } from "@supabase/ssr"
import { NextResponse, type NextRequest } from "next/server"

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  })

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
    data: { user },
  } = await supabase.auth.getUser()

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
  const backendType = process.env.NEXT_PUBLIC_BACKEND_TYPE || "serverless-dummy"
  let paramsAuthenticated = false

  if (backendType === "serverless") {
    // Supabase Auth
    paramsAuthenticated = !!user
  } else {
    // Dummy Auth
    const dummySession = request.cookies.get("dummy_session")
    paramsAuthenticated = !!dummySession
  }

  if (isProtectedPath && !paramsAuthenticated && !request.nextUrl.pathname.startsWith("/auth")) {
    const url = request.nextUrl.clone()
    url.pathname = "/auth/login"
    return NextResponse.redirect(url)
  }

  return supabaseResponse
}
