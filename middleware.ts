import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server'

const isPublicRoute = createRouteMatcher([
  '/',
  '/sign-in(.*)',
  '/sign-up(.*)',
  '/api/webhooks(.*)',
  '/organizations',
  '/organizations/(.*)',
  '/events',
  '/events/(.*)',
  '/announcements',
  '/announcements/(.*)',
  '/news',
  '/news/(.*)',
])

export default clerkMiddleware(async (auth, request) => {
  // Only protect admin and dashboard routes, and creation routes
  const isAdminRoute = request.nextUrl.pathname.startsWith('/admin')
  const isDashboardRoute = request.nextUrl.pathname.startsWith('/dashboard')
  const isCreateRoute = request.nextUrl.pathname.includes('/create')
  
  if (isAdminRoute || isDashboardRoute || isCreateRoute) {
    await auth.protect()
  }
})

export const config = {
  matcher: [
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    '/(api|trpc)(.*)',
  ],
}
