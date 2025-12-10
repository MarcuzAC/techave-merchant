import React from 'react'
import { Outlet, Link } from 'react-router-dom'
import { ShoppingBag } from 'lucide-react'

export default function AuthLayout() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
            {/* Header */}
            <header className="absolute top-0 left-0 right-0 p-6">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <Link to="/" className="flex items-center space-x-2">
                        <div className="h-8 w-8 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-700"></div>
                        <span className="text-xl font-bold text-gray-900 dark:text-white">Techaven</span>
                        <span className="text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded">
                            Seller
                        </span>
                    </Link>

                    <div className="flex items-center space-x-4">
                        <Link
                            to="/home"
                            className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-300"
                        >
                            Customer Site
                        </Link>
                        <Link
                            to="/contact"
                            className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-300"
                        >
                            Contact Support
                        </Link>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="min-h-screen flex items-center justify-center px-4 py-12">
                <Outlet />
            </main>

            {/* Footer */}
            <footer className="absolute bottom-0 left-0 right-0 p-6">
                <div className="max-w-7xl mx-auto text-center">
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                        © {new Date().getFullYear()} Techaven Marketplace
                    </p>
                </div>
            </footer>
        </div>
    )
}