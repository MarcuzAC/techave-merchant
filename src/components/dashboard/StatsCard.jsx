import React from 'react'
import { TrendingUp, TrendingDown, ArrowRight } from 'lucide-react'

export default function StatsCard({
    title,
    value,
    icon,
    color = 'blue',
    trend = null,
    trendValue = 0,
    subtitle = '',
    onClick = null,
    loading = false
}) {
    // Color mapping for different stat types
    const colorMap = {
        blue: {
            bg: 'bg-blue-50',
            text: 'text-blue-600',
            border: 'border-blue-100',
            hover: 'hover:bg-blue-100'
        },
        green: {
            bg: 'bg-green-50',
            text: 'text-green-600',
            border: 'border-green-100',
            hover: 'hover:bg-green-100'
        },
        purple: {
            bg: 'bg-purple-50',
            text: 'text-purple-600',
            border: 'border-purple-100',
            hover: 'hover:bg-purple-100'
        },
        orange: {
            bg: 'bg-orange-50',
            text: 'text-orange-600',
            border: 'border-orange-100',
            hover: 'hover:bg-orange-100'
        },
        red: {
            bg: 'bg-red-50',
            text: 'text-red-600',
            border: 'border-red-100',
            hover: 'hover:bg-red-100'
        },
        indigo: {
            bg: 'bg-indigo-50',
            text: 'text-indigo-600',
            border: 'border-indigo-100',
            hover: 'hover:bg-indigo-100'
        }
    }

    const colors = colorMap[color] || colorMap.blue

    const handleClick = () => {
        if (onClick && !loading) {
            onClick()
        }
    }

    // Format trend value
    const getTrendInfo = () => {
        if (!trend || trendValue === 0) return null

        const isPositive = trendValue > 0
        const isNegative = trendValue < 0

        return {
            icon: isPositive ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />,
            text: `${isPositive ? '+' : ''}${trendValue}%`,
            color: isPositive ? 'text-green-600' : isNegative ? 'text-red-600' : 'text-gray-600',
            bg: isPositive ? 'bg-green-100' : isNegative ? 'bg-red-100' : 'bg-gray-100'
        }
    }

    const trendInfo = getTrendInfo()

    return (
        <div
            onClick={handleClick}
            className={`relative group ${onClick ? 'cursor-pointer' : ''}`}
        >
            <div className={`
        rounded-xl border ${colors.border} ${colors.bg} p-6
        transition-all duration-300 
        ${onClick ? `hover:shadow-lg hover:scale-[1.02] ${colors.hover}` : ''}
        ${loading ? 'opacity-70' : ''}
      `}>
                {/* Top section with icon and title */}
                <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 rounded-lg ${colors.bg} ${colors.text}`}>
                        <div className="h-6 w-6">
                            {icon}
                        </div>
                    </div>

                    {onClick && (
                        <ArrowRight className={`h-5 w-5 ${colors.text} opacity-0 group-hover:opacity-100 transition-opacity`} />
                    )}
                </div>

                {/* Value and title */}
                <div className="mb-2">
                    {loading ? (
                        <div className="h-10 w-32 bg-gray-200 rounded animate-pulse"></div>
                    ) : (
                        <div className="text-2xl md:text-3xl font-bold text-gray-900">
                            {typeof value === 'number' && !isNaN(value)
                                ? value.toLocaleString()
                                : value
                            }
                        </div>
                    )}

                    <h3 className="text-sm font-medium text-gray-600 mt-1">
                        {title}
                    </h3>
                </div>

                {/* Subtitle and trend */}
                {(subtitle || trendInfo) && (
                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                        {subtitle && (
                            <span className="text-xs text-gray-500">
                                {subtitle}
                            </span>
                        )}

                        {trendInfo && !loading && (
                            <div className="flex items-center space-x-1">
                                <div className={`p-1 rounded ${trendInfo.bg}`}>
                                    {trendInfo.icon}
                                </div>
                                <span className={`text-xs font-medium ${trendInfo.color}`}>
                                    {trendInfo.text}
                                </span>
                            </div>
                        )}

                        {loading && (
                            <div className="h-4 w-16 bg-gray-200 rounded animate-pulse"></div>
                        )}
                    </div>
                )}

                {/* Loading skeleton */}
                {loading && (
                    <div className="absolute inset-0 bg-white bg-opacity-50 rounded-xl flex items-center justify-center">
                        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
                    </div>
                )}
            </div>

            {/* Optional: Tooltip on hover */}
            {onClick && (
                <div className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs px-2 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    Click to view details
                </div>
            )}
        </div>
    )
}

// Pre-built stat cards for common use cases
export function RevenueCard({ value, trendValue, loading = false, onClick }) {
    return (
        <StatsCard
            title="Total Revenue"
            value={`$${typeof value === 'number' ? value.toLocaleString() : value}`}
            icon={
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            }
            color="green"
            trendValue={trendValue}
            subtitle="This month"
            loading={loading}
            onClick={onClick}
        />
    )
}

export function OrdersCard({ value, trendValue, loading = false, onClick }) {
    return (
        <StatsCard
            title="Total Orders"
            value={value}
            icon={
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
            }
            color="blue"
            trendValue={trendValue}
            subtitle="Completed orders"
            loading={loading}
            onClick={onClick}
        />
    )
}

export function ProductsCard({ value, trendValue, loading = false, onClick }) {
    return (
        <StatsCard
            title="Active Products"
            value={value}
            icon={
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
            }
            color="purple"
            trendValue={trendValue}
            subtitle="In stock"
            loading={loading}
            onClick={onClick}
        />
    )
}

export function CustomersCard({ value, trendValue, loading = false, onClick }) {
    return (
        <StatsCard
            title="Total Customers"
            value={value}
            icon={
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5 2.197v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
            }
            color="orange"
            trendValue={trendValue}
            subtitle="Active buyers"
            loading={loading}
            onClick={onClick}
        />
    )
}