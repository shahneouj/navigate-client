import { NextResponse } from 'next/server'

// This function can be marked `async` if using `await` inside
export function proxy(request) {

  const cookieValue = request.cookies.get('auth')?.value

  // If the cookie is not "true", redirect to /login
  if (cookieValue !== "true") {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  // Otherwise continue normally
  return NextResponse.next()
}

// Alternatively, you can use a default export:
// export default function proxy(request) { ... }

export const config = {
  matcher: [
    '/about'
  ],
}