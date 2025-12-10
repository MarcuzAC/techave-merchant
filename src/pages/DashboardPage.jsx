import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import ProtectedRoute from '../components/ProtectedRoute'
import Sidebar from '../components/dashboard/Sidebar'
import Header from '../components/dashboard/Header'
import StatsCard from '../components/dashboard/StatsCard'
import { ShoppingBag, Package, DollarSign, Users } from 'lucide-react'

function DashboardPage() {
    const [stats, setStats] = useState({
        totalProducts: 0,
        totalOrders: 0,
        totalRevenue: 0,
        activeCustomers: 0
    })
    const [loading, setLoading] = useState(true)
    const navigate = useNavigate()

    useEffect(() => {
        fetchDashboardData()
    }, [])

    const fetchDashboardData = async () => {
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000))

            setStats({
                totalProducts: 42,
                totalOrders: 128,
                totalRevenue: 12560,
                activeCustomers: 89
            })
        } catch (error) {
            console.error('Error fetching dashboard data:', error)
        } finally {
            setLoading(false)
        }
    }

    if (loading) {
        return (
            <ProtectedRoute>
                <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                </div>
            </ProtectedRoute>
        )
    }

    return (
        <ProtectedRoute>
            <div className="min-h-screen bg-gray-50">
                <Sidebar />
                <div className="md:pl-64">
                    <Header />
                    <main className="py-6">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                            <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>

                            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                                <StatsCard
                                    title="Total Products"
                                    value={stats.totalProducts}
                                    icon={<Package className="h-6 w-6" />}
                                    color="blue"
                                    trend="+12%"
                                    onClick={() => navigate('/products')}
                                />
                                <StatsCard
                                    title="Total Orders"
                                    value={stats.totalOrders}
                                    icon={<ShoppingBag className="h-6 w-6" />}
                                    color="green"
                                    trend="+8%"
                                    onClick={() => navigate('/orders')}
                                />
                                <StatsCard
                                    title="Total Revenue"
                                    value={`$${stats.totalRevenue.toLocaleString()}`}
                                    icon={<DollarSign className="h-6 w-6" />}
                                    color="purple"
                                    trend="+15%"
                                />
                                <StatsCard
                                    title="Active Customers"
                                    value={stats.activeCustomers}
                                    icon={<Users className="h-6 w-6" />}
                                    color="orange"
                                    trend="+5%"
                                    onClick={() => navigate('/customers')}
                                />
                            </div>

                            {/* Recent Activity Section */}
                            <div className="mt-8 bg-white shadow rounded-lg">
                                <div className="px-4 py-5 sm:p-6">
                                    <h3 className="text-lg font-medium text-gray-900">Recent Activity</h3>
                                    <div className="mt-4">
                                        <div className="space-y-4">
                                            {[1, 2, 3].map((item) => (
                                                <div key={item} className="flex items-center justify-between py-3 border-b last:border-0">
                                                    <div className="flex items-center">
                                                        <div className="flex-shrink-0">
                                                            <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                                                                <ShoppingBag className="h-5 w-5 text-blue-600" />
                                                            </div>
                                                        </div>
                                                        <div className="ml-4">
                                                            <p className="text-sm font-medium text-gray-900">New order received</p>
                                                            <p className="text-sm text-gray-500">Order #ORD-{item}001</p>
                                                        </div>
                                                    </div>
                                                    <span className="text-sm text-gray-500">2 hours ago</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </main>
                </div>
            </div>
        </ProtectedRoute>
    )
}

export default DashboardPage