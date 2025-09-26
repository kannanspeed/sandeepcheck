import { updateSession } from '@/lib/supabase/middleware'
import { NextResponse, NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  const { pathname } = new URL(request.url)
  
  // Allow access to login, auth callback, and static files
  if (pathname === '/login' || 
      pathname.startsWith('/auth/') || 
      pathname.startsWith('/_next') || 
      pathname.startsWith('/favicon')) {
    return NextResponse.next()
  }

  // Handle authentication for all other routes
  try {
    return await updateSession(request)
  } catch (error) {
    // If there's an error, redirect to login
    return NextResponse.redirect(new URL('/login', request.url))
  }
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * Feel free to modify this pattern to include more paths.
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}




