import React, { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from '../dashboard/Sidebar'
import Header from '../dashboard/Header'

export default function DashboardLayout() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false)

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            <Sidebar
                isMobileOpen={isSidebarOpen}
                onMobileClose={() => setIsSidebarOpen(false)}
            />

            <div className="md:pl-64 flex flex-col min-h-screen">
                <Header
                    toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
                    isSidebarOpen={isSidebarOpen}
                />

                <main className="flex-1 pb-8">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
                        <Outlet />
                    </div>
                </main>

                {/* Footer */}
                <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 py-4">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
                        <p className="text-center text-sm text-gray-500 dark:text-gray-400">
                            © {new Date().getFullYear()} Techaven Seller Dashboard v{import.meta.env.VITE_APP_VERSION}
                        </p>
                    </div>
                </footer>
            </div>
        </div>
    )
}