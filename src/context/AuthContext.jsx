import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { authApi } from '../api/auth'

// Create Auth Context
const AuthContext = createContext({
    user: null,
    loading: true,
    isAuthenticated: false,
    login: async () => ({ success: false, error: '' }),
    register: async () => ({ success: false, error: '' }),
    logout: () => { },
    updateUser: () => { }
})

// Custom hook to use auth context
export const useAuth = () => useContext(AuthContext)

// Auth Provider Component
export function AuthProvider({ children }) {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    const navigate = useNavigate()

    // Check authentication status on mount
    useEffect(() => {
        checkAuth()
    }, [])

    const checkAuth = useCallback(async () => {
        try {
            setLoading(true)
            const token = localStorage.getItem('seller_token')

            if (!token) {
                setLoading(false)
                return
            }

            // Verify token with backend
            const userData = await authApi.getCurrentUser()
            if (userData) {
                setUser(userData)
            } else {
                // Token is invalid, clear it
                localStorage.removeItem('seller_token')
            }
        } catch (err) {
            console.error('Auth check failed:', err)
            localStorage.removeItem('seller_token')
        } finally {
            setLoading(false)
        }
    }, [])

    const login = async (email, password) => {
        try {
            setLoading(true)
            setError(null)

            const response = await authApi.login({
                email,
                password,
                role: 'seller'
            })

            if (response.token) {
                // Store token
                localStorage.setItem('seller_token', response.token)

                // Set user data
                setUser(response.user)

                // Redirect to dashboard
                navigate('/dashboard')

                return { success: true, user: response.user }
            } else {
                const errorMsg = response.message || 'Login failed'
                setError(errorMsg)
                return { success: false, error: errorMsg }
            }
        } catch (err) {
            const errorMsg = err.response?.data?.message || 'Network error. Please try again.'
            setError(errorMsg)
            return { success: false, error: errorMsg }
        } finally {
            setLoading(false)
        }
    }

    const register = async (userData) => {
        try {
            setLoading(true)
            setError(null)

            const response = await authApi.register({
                ...userData,
                role: 'seller'
            })

            if (response.token) {
                // Store token
                localStorage.setItem('seller_token', response.token)

                // Set user data
                setUser(response.user)

                // Redirect to dashboard
                navigate('/dashboard')

                return { success: true, user: response.user }
            } else {
                const errorMsg = response.message || 'Registration failed'
                setError(errorMsg)
                return { success: false, error: errorMsg }
            }
        } catch (err) {
            const errorMsg = err.response?.data?.message || 'Network error. Please try again.'
            setError(errorMsg)
            return { success: false, error: errorMsg }
        } finally {
            setLoading(false)
        }
    }

    const logout = async () => {
        try {
            setLoading(true)

            // Call logout API
            await authApi.logout()

            // Clear local storage
            localStorage.removeItem('seller_token')
            localStorage.removeItem('seller_user')

            // Clear state
            setUser(null)
            setError(null)

            // Redirect to login
            navigate('/login')
        } catch (err) {
            console.error('Logout error:', err)
            // Still clear local storage and redirect even if API fails
            localStorage.removeItem('seller_token')
            localStorage.removeItem('seller_user')
            setUser(null)
            navigate('/login')
        } finally {
            setLoading(false)
        }
    }

    const updateUser = (userData) => {
        setUser(prev => ({ ...prev, ...userData }))
        // Optionally save to local storage
        localStorage.setItem('seller_user', JSON.stringify(userData))
    }

    const value = {
        user,
        loading,
        error,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        updateUser,
        refreshAuth: checkAuth
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}

// Protected Route Component
export function ProtectedRoute({ children, requireAuth = true }) {
    const { user, loading, isAuthenticated } = useAuth()
    const navigate = useNavigate()

    useEffect(() => {
        if (!loading) {
            if (requireAuth && !isAuthenticated) {
                navigate('/login', {
                    state: {
                        from: window.location.pathname,
                        message: 'Please login to access this page'
                    }
                })
            } else if (!requireAuth && isAuthenticated) {
                navigate('/dashboard')
            }
        }
    }, [loading, isAuthenticated, requireAuth, navigate])

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        )
    }

    if (requireAuth && !isAuthenticated) {
        return null // Will redirect in useEffect
    }

    return children
}

// Public Route Component (for login/register pages)
export function PublicRoute({ children }) {
    return (
        <ProtectedRoute requireAuth={false}>
            {children}
        </ProtectedRoute>
    )
}