import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'

export async function GET(request) {
    try {
        const cookieStore = await cookies()
        const token = cookieStore.get('seller_token')?.value

        if (!token) {
            return NextResponse.json(null)
        }

        // Verify token with backend
        const response = await fetch(`${process.env.BACKEND_URL}/users/me`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        })

        if (!response.ok) {
            return NextResponse.json(null)
        }

        const user = await response.json()
        return NextResponse.json(user)
    } catch (error) {
        return NextResponse.json(null)
    }
}