import { NextResponse } from 'next/server'

export function middleware(request) {
    const token = request.cookies.get('seller_token')?.value
    const { pathname } = request.nextUrl

    // Protected routes
    const protectedRoutes = ['/dashboard', '/dashboard/products', '/dashboard/categories', '/dashboard/orders', '/dashboard/profile']

    // Auth routes (should not be accessible when logged in)
    const authRoutes = ['/auth/login', '/auth/register']

    // Check if user is trying to access protected route without token
    if (protectedRoutes.some(route => pathname.startsWith(route)) && !token) {
        const loginUrl = new URL('/auth/login', request.url)
        loginUrl.searchParams.set('redirect', pathname)
        return NextResponse.redirect(loginUrl)
    }

    // Check if user is trying to access auth route with token
    if (authRoutes.includes(pathname) && token) {
        return NextResponse.redirect(new URL('/dashboard', request.url))
    }

    return NextResponse.next()
}

export const config = {
    matcher: [
        '/dashboard/:path*',
        '/auth/login',
        '/auth/register',
    ]
}