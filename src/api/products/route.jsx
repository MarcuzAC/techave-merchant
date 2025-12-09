import { NextResponse } from 'next/server'

export async function GET(request) {
    try {
        const token = request.headers.get('authorization')?.replace('Bearer ', '')

        const response = await fetch(`${process.env.BACKEND_URL}/products/seller`, {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        })

        const data = await response.json()

        if (!response.ok) {
            return NextResponse.json(
                { error: data.message || 'Failed to fetch products' },
                { status: response.status }
            )
        }

        return NextResponse.json(data)
    } catch (error) {
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        )
    }
}

export async function POST(request) {
    try {
        const token = request.headers.get('authorization')?.replace('Bearer ', '')
        const formData = await request.formData()

        const response = await fetch(`${process.env.BACKEND_URL}/products`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`
            },
            body: formData
        })

        const data = await response.json()

        if (!response.ok) {
            return NextResponse.json(
                { error: data.message || 'Failed to create product' },
                { status: response.status }
            )
        }

        return NextResponse.json(data)
    } catch (error) {
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        )
    }
}