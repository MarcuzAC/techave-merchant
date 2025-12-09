'use client'

import { createContext, useContext, useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

const AuthContext = createContext({})

export const useAuth = () => useContext(AuthContext)

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)
    const router = useRouter()

    useEffect(() => {
        checkUser()
    }, [])

    const checkUser = async () => {
        try {
            const token = localStorage.getItem('seller_token')
            if (!token) {
                setLoading(false)
                return
            }

            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/me`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            })

            if (response.ok) {
                const userData = await response.json()
                setUser(userData)
            } else {
                localStorage.removeItem('seller_token')
            }
        } catch (error) {
            console.error('Auth check failed:', error)
        } finally {
            setLoading(false)
        }
    }

    const login = async (email, password) => {
        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password, role: 'seller' })
            })

            const data = await response.json()

            if (response.ok && data.token) {
                localStorage.setItem('seller_token', data.token)
                setUser(data.user)
                router.push('/dashboard')
                return { success: true }
            }
            return { success: false, error: data.message || 'Login failed' }
        } catch (error) {
            return { success: false, error: 'Network error' }
        }
    }

    const register = async (userData) => {
        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...userData, role: 'seller' })
            })

            const data = await response.json()

            if (response.ok && data.token) {
                localStorage.setItem('seller_token', data.token)
                setUser(data.user)
                router.push('/dashboard')
                return { success: true }
            }
            return { success: false, error: data.message || 'Registration failed' }
        } catch (error) {
            return { success: false, error: 'Network error' }
        }
    }

    const logout = () => {
        localStorage.removeItem('seller_token')
        setUser(null)
        router.push('/auth/login')
    }

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    )
}