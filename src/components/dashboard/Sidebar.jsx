import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
    Home,
    Package,
    Tag,
    User,
    BarChart3,
    ShoppingBag,
    LogOut
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: Home },
    { name: 'Products', href: '/dashboard/products', icon: Package },
    { name: 'Categories', href: '/dashboard/categories', icon: Tag },
    { name: 'Orders', href: '/dashboard/orders', icon: ShoppingBag },
    { name: 'Analytics', href: '/dashboard/analytics', icon: BarChart3 },
    { name: 'Profile', href: '/dashboard/profile', icon: User },
]

export default function Sidebar({ isOpen = false, onClose }) {
    const location = useLocation()
    const { logout } = useAuth()

    const isActive = (path) => {
        return location.pathname === path || location.pathname.startsWith(path + '/')
    }

    const handleLogout = () => {
        logout()
        if (onClose) onClose()
    }

    return (
        <div className={`
      ${isOpen ? 'block' : 'hidden'} 
      md:flex md:w-64 md:flex-col
    `}>
            <div className="flex flex-col flex-1 min-h-0 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800">
                <div className="flex flex-col flex-1 pt-5 pb-4 overflow-y-auto">

                    {/* Logo/Brand */}
                    <div className="flex items-center flex-shrink-0 px-4 mb-8">
                        <div className="h-8 w-8 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-700 mr-3"></div>
                        <div>
                            <h1 className="text-xl font-bold text-gray-800 dark:text-white">Seller Dashboard</h1>
                            <p className="text-xs text-gray-500 dark:text-gray-400">Techaven Marketplace</p>
                        </div>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 px-2 space-y-1">
                        {navigation.map((item) => {
                            const active = isActive(item.href)
                            return (
                                <Link
                                    key={item.name}
                                    to={item.href}
                                    onClick={() => {
                                        if (onClose) onClose()
                                    }}
                                    className={`
                    group flex items-center px-3 py-3 text-sm font-medium rounded-lg mx-2
                    transition-colors duration-200
                    ${active
                                            ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 border-l-4 border-blue-600'
                                            : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-100'
                                        }
                  `}
                                >
                                    <item.icon
                                        className={`
                      mr-3 h-5 w-5 flex-shrink-0
                      ${active
                                                ? 'text-blue-600 dark:text-blue-400'
                                                : 'text-gray-400 dark:text-gray-500 group-hover:text-gray-500 dark:group-hover:text-gray-400'
                                            }
                    `}
                                    />
                                    {item.name}
                                    {active && (
                                        <div className="ml-auto h-2 w-2 rounded-full bg-blue-600 animate-pulse"></div>
                                    )}
                                </Link>
                            )
                        })}

                        {/* Logout Button */}
                        <button
                            onClick={handleLogout}
                            className="w-full group flex items-center px-3 py-3 text-sm font-medium rounded-lg mx-2 
                text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 
                hover:text-gray-900 dark:hover:text-gray-100 transition-colors duration-200"
                        >
                            <LogOut className="mr-3 h-5 w-5 text-gray-400 dark:text-gray-500 group-hover:text-gray-500 dark:group-hover:text-gray-400" />
                            Logout
                        </button>
                    </nav>

                    {/* Store Info Footer */}
                    <div className="px-4 mt-auto pt-4 border-t border-gray-200 dark:border-gray-800">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-900 dark:text-white">
                                    Store Status
                                </p>
                                <div className="flex items-center mt-1">
                                    <div className="h-2 w-2 rounded-full bg-green-500 mr-2"></div>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">Online</p>
                                </div>
                            </div>
                            <span className="text-xs bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 px-2 py-1 rounded">
                                Active
                            </span>
                        </div>

                        <div className="mt-4 text-xs text-gray-500 dark:text-gray-400 text-center">
                            <p>© {new Date().getFullYear()} Techaven</p>
                            <p className="mt-1">v1.0.0 • Seller Portal</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

// Mobile Sidebar Overlay Wrapper (Optional)
export function MobileSidebarWrapper({ children, isOpen, onClose }) {
    return (
        <>
            {/* Mobile overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 z-40 bg-gray-600 bg-opacity-75 md:hidden"
                    onClick={onClose}
                />
            )}

            {/* Sidebar */}
            <div className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-gray-900 
        border-r border-gray-200 dark:border-gray-800
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'} 
        md:relative md:translate-x-0 md:flex md:flex-col md:inset-y-0
      `}>
                {children}
            </div>
        </>
    )
}