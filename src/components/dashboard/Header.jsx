import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
    Search,
    Bell,
    HelpCircle,
    User,
    Settings,
    LogOut,
    ChevronDown,
    Menu,
    X,
    Moon,
    Sun
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

export default function Header({ toggleSidebar, isSidebarOpen }) {
    const [isSearchOpen, setIsSearchOpen] = useState(false)
    const [notifications, setNotifications] = useState([])
    const [isProfileOpen, setIsProfileOpen] = useState(false)
    const [isNotificationsOpen, setIsNotificationsOpen] = useState(false)
    const [isHelpOpen, setIsHelpOpen] = useState(false)
    const [darkMode, setDarkMode] = useState(false)
    const [unreadCount, setUnreadCount] = useState(3)

    const { user, logout } = useAuth()
    const navigate = useNavigate()

    // Mock notifications data
    useEffect(() => {
        const mockNotifications = [
            { id: 1, type: 'order', title: 'New order received', description: 'Order #ORD-001234 from John Doe', time: '2 min ago', read: false },
            { id: 2, type: 'product', title: 'Product review', description: 'New 5-star review for "Wireless Headphones"', time: '15 min ago', read: false },
            { id: 3, type: 'stock', title: 'Low stock alert', description: 'iPhone 13 Pro (5 remaining)', time: '1 hour ago', read: true },
            { id: 4, type: 'system', title: 'System update', description: 'Scheduled maintenance tonight at 2 AM', time: '2 hours ago', read: true },
            { id: 5, type: 'payment', title: 'Payment processed', description: '$356.90 payment received', time: '3 hours ago', read: true }
        ]
        setNotifications(mockNotifications)
    }, [])

    const handleSearch = (e) => {
        e.preventDefault()
        const searchTerm = e.target.search.value
        if (searchTerm.trim()) {
            console.log('Searching for:', searchTerm)
            // Implement search functionality
        }
    }

    const markAllAsRead = () => {
        const updated = notifications.map(n => ({ ...n, read: true }))
        setNotifications(updated)
        setUnreadCount(0)
    }

    const handleLogout = () => {
        logout()
        navigate('/login')
    }

    const toggleDarkMode = () => {
        setDarkMode(!darkMode)
        if (!darkMode) {
            document.documentElement.classList.add('dark')
        } else {
            document.documentElement.classList.remove('dark')
        }
    }

    const getNotificationIcon = (type) => {
        switch (type) {
            case 'order':
                return '🛒'
            case 'product':
                return '⭐'
            case 'stock':
                return '📦'
            case 'system':
                return '⚙️'
            case 'payment':
                return '💰'
            default:
                return '🔔'
        }
    }

    return (
        <header className="sticky top-0 z-40 bg-white border-b border-gray-200 dark:bg-gray-900 dark:border-gray-800">
            <div className="px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">

                    {/* Left section - Sidebar toggle and breadcrumb */}
                    <div className="flex items-center">
                        {/* Mobile sidebar toggle */}
                        <button
                            onClick={toggleSidebar}
                            className="md:hidden p-2 rounded-md text-gray-500 hover:text-gray-700 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-gray-300 dark:hover:bg-gray-800"
                        >
                            {isSidebarOpen ? (
                                <X className="h-5 w-5" />
                            ) : (
                                <Menu className="h-5 w-5" />
                            )}
                        </button>

                        {/* Breadcrumb/Title */}
                        <div className="hidden md:flex items-center space-x-2 ml-4">
                            <span className="text-gray-500 dark:text-gray-400">Dashboard</span>
                            <ChevronDown className="h-4 w-4 text-gray-400 dark:text-gray-500 transform -rotate-90" />
                            <span className="text-gray-900 dark:text-gray-200 font-medium">Overview</span>
                        </div>
                    </div>

                    {/* Center section - Search */}
                    <div className={`flex-1 max-w-2xl mx-4 transition-all duration-300 ${isSearchOpen ? 'block' : 'hidden md:block'}`}>
                        <form onSubmit={handleSearch} className="relative">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 dark:text-gray-500" />
                                <input
                                    type="search"
                                    name="search"
                                    placeholder="Search products, orders, customers..."
                                    className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 dark:border-gray-700 dark:text-gray-200 dark:placeholder-gray-500"
                                />
                                <button
                                    type="button"
                                    onClick={() => setIsSearchOpen(false)}
                                    className="md:hidden absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                >
                                    <X className="h-4 w-4" />
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* Right section - Actions */}
                    <div className="flex items-center space-x-2">

                        {/* Mobile search toggle */}
                        <button
                            onClick={() => setIsSearchOpen(!isSearchOpen)}
                            className="md:hidden p-2 rounded-md text-gray-500 hover:text-gray-700 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-gray-300 dark:hover:bg-gray-800"
                        >
                            <Search className="h-5 w-5" />
                        </button>

                        {/* Dark mode toggle */}
                        <button
                            onClick={toggleDarkMode}
                            className="hidden md:flex p-2 rounded-md text-gray-500 hover:text-gray-700 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-gray-300 dark:hover:bg-gray-800"
                            title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
                        >
                            {darkMode ? (
                                <Sun className="h-5 w-5" />
                            ) : (
                                <Moon className="h-5 w-5" />
                            )}
                        </button>

                        {/* Help dropdown */}
                        <div className="relative">
                            <button
                                onClick={() => setIsHelpOpen(!isHelpOpen)}
                                className="p-2 rounded-md text-gray-500 hover:text-gray-700 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-gray-300 dark:hover:bg-gray-800"
                            >
                                <HelpCircle className="h-5 w-5" />
                            </button>

                            {isHelpOpen && (
                                <>
                                    <div
                                        className="fixed inset-0 z-30"
                                        onClick={() => setIsHelpOpen(false)}
                                    />
                                    <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-40">
                                        <div className="p-4">
                                            <h3 className="text-sm font-medium text-gray-900 dark:text-gray-200 mb-3">Help & Support</h3>
                                            <div className="space-y-2">
                                                <button
                                                    onClick={() => {
                                                        navigate('/help')
                                                        setIsHelpOpen(false)
                                                    }}
                                                    className="w-full text-left px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                                                >
                                                    📚 Documentation
                                                </button>
                                                <button
                                                    onClick={() => {
                                                        navigate('/help/contact')
                                                        setIsHelpOpen(false)
                                                    }}
                                                    className="w-full text-left px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                                                >
                                                    💬 Contact Support
                                                </button>
                                                <button
                                                    onClick={() => {
                                                        navigate('/help/tutorials')
                                                        setIsHelpOpen(false)
                                                    }}
                                                    className="w-full text-left px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                                                >
                                                    🎬 Video Tutorials
                                                </button>
                                                <button
                                                    onClick={() => {
                                                        window.open('https://api.example.com/docs', '_blank')
                                                        setIsHelpOpen(false)
                                                    }}
                                                    className="w-full text-left px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                                                >
                                                    🔧 API Documentation
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>

                        {/* Notifications dropdown */}
                        <div className="relative">
                            <button
                                onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                                className="p-2 rounded-md text-gray-500 hover:text-gray-700 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-gray-300 dark:hover:bg-gray-800 relative"
                            >
                                <Bell className="h-5 w-5" />
                                {unreadCount > 0 && (
                                    <span className="absolute -top-1 -right-1 h-5 w-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                                        {unreadCount}
                                    </span>
                                )}
                            </button>

                            {isNotificationsOpen && (
                                <>
                                    <div
                                        className="fixed inset-0 z-30"
                                        onClick={() => setIsNotificationsOpen(false)}
                                    />
                                    <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-40">
                                        <div className="p-4">
                                            <div className="flex items-center justify-between mb-3">
                                                <h3 className="text-sm font-medium text-gray-900 dark:text-gray-200">Notifications</h3>
                                                <button
                                                    onClick={markAllAsRead}
                                                    className="text-xs text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300"
                                                >
                                                    Mark all as read
                                                </button>
                                            </div>

                                            <div className="space-y-3 max-h-80 overflow-y-auto">
                                                {notifications.length === 0 ? (
                                                    <div className="text-center py-4 text-gray-500 dark:text-gray-400">
                                                        No notifications
                                                    </div>
                                                ) : (
                                                    notifications.map((notification) => (
                                                        <div
                                                            key={notification.id}
                                                            className={`flex items-start space-x-3 p-2 rounded-lg ${!notification.read ? 'bg-blue-50 dark:bg-blue-900/20' : ''}`}
                                                        >
                                                            <div className="text-xl">
                                                                {getNotificationIcon(notification.type)}
                                                            </div>
                                                            <div className="flex-1 min-w-0">
                                                                <p className="text-sm font-medium text-gray-900 dark:text-gray-200">
                                                                    {notification.title}
                                                                </p>
                                                                <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                                                                    {notification.description}
                                                                </p>
                                                                <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                                                                    {notification.time}
                                                                </p>
                                                            </div>
                                                            {!notification.read && (
                                                                <div className="h-2 w-2 bg-blue-500 rounded-full"></div>
                                                            )}
                                                        </div>
                                                    ))
                                                )}
                                            </div>

                                            <button
                                                onClick={() => {
                                                    navigate('/dashboard/notifications')
                                                    setIsNotificationsOpen(false)
                                                }}
                                                className="w-full mt-3 py-2 text-center text-sm text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 border-t border-gray-200 dark:border-gray-700"
                                            >
                                                View all notifications
                                            </button>
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>

                        {/* Profile dropdown */}
                        <div className="relative">
                            <button
                                onClick={() => setIsProfileOpen(!isProfileOpen)}
                                className="flex items-center space-x-2 p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                            >
                                <div className="h-8 w-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white font-medium">
                                    {user?.name?.charAt(0) || 'S'}
                                </div>
                                <div className="hidden md:flex items-center">
                                    <div className="text-left">
                                        <p className="text-sm font-medium text-gray-900 dark:text-gray-200">
                                            {user?.name || 'Seller'}
                                        </p>
                                        <p className="text-xs text-gray-500 dark:text-gray-400">
                                            {user?.shopName || 'My Shop'}
                                        </p>
                                    </div>
                                    <ChevronDown className={`h-4 w-4 ml-2 text-gray-400 transition-transform ${isProfileOpen ? 'rotate-180' : ''}`} />
                                </div>
                            </button>

                            {isProfileOpen && (
                                <>
                                    <div
                                        className="fixed inset-0 z-30"
                                        onClick={() => setIsProfileOpen(false)}
                                    />
                                    <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-40">
                                        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                                            <div className="flex items-center space-x-3">
                                                <div className="h-10 w-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white font-medium text-lg">
                                                    {user?.name?.charAt(0) || 'S'}
                                                </div>
                                                <div>
                                                    <p className="text-sm font-medium text-gray-900 dark:text-gray-200">
                                                        {user?.name || 'Seller Name'}
                                                    </p>
                                                    <p className="text-xs text-gray-500 dark:text-gray-400">
                                                        {user?.email || 'seller@example.com'}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="py-2">
                                            <button
                                                onClick={() => {
                                                    navigate('/dashboard/profile')
                                                    setIsProfileOpen(false)
                                                }}
                                                className="w-full flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                                            >
                                                <User className="h-4 w-4 mr-3" />
                                                Your Profile
                                            </button>
                                            <button
                                                onClick={() => {
                                                    navigate('/dashboard/settings')
                                                    setIsProfileOpen(false)
                                                }}
                                                className="w-full flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                                            >
                                                <Settings className="h-4 w-4 mr-3" />
                                                Settings
                                            </button>
                                            <button
                                                onClick={toggleDarkMode}
                                                className="w-full flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                                            >
                                                {darkMode ? (
                                                    <>
                                                        <Sun className="h-4 w-4 mr-3" />
                                                        Light Mode
                                                    </>
                                                ) : (
                                                    <>
                                                        <Moon className="h-4 w-4 mr-3" />
                                                        Dark Mode
                                                    </>
                                                )}
                                            </button>
                                        </div>

                                        <div className="py-2 border-t border-gray-200 dark:border-gray-700">
                                            <button
                                                onClick={handleLogout}
                                                className="w-full flex items-center px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20"
                                            >
                                                <LogOut className="h-4 w-4 mr-3" />
                                                Sign out
                                            </button>
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </header>
    )
}