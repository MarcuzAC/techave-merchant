import React, { useState } from 'react'
import {
    Edit,
    Trash2,
    Eye,
    MoreVertical,
    Package,
    CheckCircle,
    XCircle,
    AlertCircle,
    Filter,
    ChevronDown,
    Star
} from 'lucide-react'

export default function ProductTable({
    products,
    onDelete,
    onEdit,
    onView,
    onSelect,
    selectedProducts = [],
    showBulkActions = true
}) {
    const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'asc' })
    const [bulkSelectAll, setBulkSelectAll] = useState(false)

    const formatPrice = (price) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(price || 0)
    }

    const getStatusInfo = (product) => {
        const status = product.status?.toLowerCase() || 'active'
        const stock = product.stock || 0

        if (stock === 0) {
            return {
                text: 'Out of Stock',
                color: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300',
                icon: <XCircle className="h-4 w-4 mr-1" />
            }
        }

        if (stock <= 10) {
            return {
                text: 'Low Stock',
                color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300',
                icon: <AlertCircle className="h-4 w-4 mr-1" />
            }
        }

        if (status === 'inactive') {
            return {
                text: 'Inactive',
                color: 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300',
                icon: <XCircle className="h-4 w-4 mr-1" />
            }
        }

        return {
            text: 'Active',
            color: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
            icon: <CheckCircle className="h-4 w-4 mr-1" />
        }
    }

    const getRatingStars = (rating) => {
        const fullStars = Math.floor(rating || 0)
        const hasHalfStar = (rating || 0) % 1 >= 0.5

        return (
            <div className="flex items-center">
                {[...Array(5)].map((_, index) => (
                    <Star
                        key={index}
                        className={`h-3 w-3 ${index < fullStars ? 'text-yellow-500 fill-yellow-500' :
                            (index === fullStars && hasHalfStar ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300')}`}
                    />
                ))}
                <span className="ml-1 text-xs text-gray-500">({rating || 0})</span>
            </div>
        )
    }

    const handleSort = (key) => {
        setSortConfig(current => ({
            key,
            direction: current.key === key && current.direction === 'asc' ? 'desc' : 'asc'
        }))
    }

    const sortedProducts = [...products].sort((a, b) => {
        const aValue = a[sortConfig.key]
        const bValue = b[sortConfig.key]

        if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1
        if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1
        return 0
    })

    const handleBulkSelectAll = () => {
        const newSelectAll = !bulkSelectAll
        setBulkSelectAll(newSelectAll)
        if (onSelect) {
            products.forEach(product => {
                onSelect(product._id, newSelectAll)
            })
        }
    }

    const handleProductSelect = (productId, isSelected) => {
        if (onSelect) {
            onSelect(productId, isSelected)
        }
    }

    const getSortIcon = (key) => {
        if (sortConfig.key !== key) {
            return <ChevronDown className="h-4 w-4 ml-1 opacity-0 group-hover:opacity-50" />
        }
        return (
            <ChevronDown className={`h-4 w-4 ml-1 transform transition-transform ${sortConfig.direction === 'desc' ? 'rotate-180' : ''
                }`} />
        )
    }

    return (
        <div className="overflow-hidden">
            {/* Bulk Actions Bar */}
            {showBulkActions && selectedProducts.length > 0 && (
                <div className="bg-blue-50 dark:bg-blue-900/20 border-b border-blue-200 dark:border-blue-800 px-6 py-3 flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <span className="text-sm text-blue-700 dark:text-blue-300">
                            {selectedProducts.length} product{selectedProducts.length !== 1 ? 's' : ''} selected
                        </span>
                        <div className="flex items-center space-x-2">
                            <button className="px-3 py-1 text-sm bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded hover:bg-gray-50 dark:hover:bg-gray-700">
                                Make Active
                            </button>
                            <button className="px-3 py-1 text-sm bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded hover:bg-gray-50 dark:hover:bg-gray-700">
                                Update Price
                            </button>
                            <button className="px-3 py-1 text-sm bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 rounded hover:bg-red-100 dark:hover:bg-red-900/50">
                                Delete Selected
                            </button>
                        </div>
                    </div>
                    <button
                        onClick={() => onSelect && onSelect('all', false)}
                        className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-300"
                    >
                        Clear selection
                    </button>
                </div>
            )}

            {/* Table */}
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-800">
                    <thead className="bg-gray-50 dark:bg-gray-900">
                        <tr>
                            {/* Checkbox Column */}
                            {showBulkActions && (
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                    <input
                                        type="checkbox"
                                        checked={bulkSelectAll}
                                        onChange={handleBulkSelectAll}
                                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                    />
                                </th>
                            )}

                            {/* Product Column */}
                            <th
                                className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider cursor-pointer group"
                                onClick={() => handleSort('name')}
                            >
                                <div className="flex items-center">
                                    Product
                                    {getSortIcon('name')}
                                </div>
                            </th>

                            {/* Category Column */}
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                Category
                            </th>

                            {/* Price Column */}
                            <th
                                className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider cursor-pointer group"
                                onClick={() => handleSort('price')}
                            >
                                <div className="flex items-center">
                                    Price
                                    {getSortIcon('price')}
                                </div>
                            </th>

                            {/* Stock Column */}
                            <th
                                className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider cursor-pointer group"
                                onClick={() => handleSort('stock')}
                            >
                                <div className="flex items-center">
                                    Stock
                                    {getSortIcon('stock')}
                                </div>
                            </th>

                            {/* Rating Column */}
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                Rating
                            </th>

                            {/* Status Column */}
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                Status
                            </th>

                            {/* Actions Column */}
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                Actions
                            </th>
                        </tr>
                    </thead>

                    <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-800">
                        {sortedProducts.length === 0 ? (
                            <tr>
                                <td
                                    colSpan={showBulkActions ? 8 : 7}
                                    className="px-6 py-12 text-center"
                                >
                                    <div className="flex flex-col items-center justify-center">
                                        <Package className="h-12 w-12 text-gray-300 dark:text-gray-700 mb-4" />
                                        <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                                            No products found
                                        </h3>
                                        <p className="text-gray-500 dark:text-gray-400">
                                            Try adjusting your search or filters
                                        </p>
                                    </div>
                                </td>
                            </tr>
                        ) : (
                            sortedProducts.map((product) => {
                                const statusInfo = getStatusInfo(product)
                                const isSelected = selectedProducts.includes(product._id)

                                return (
                                    <tr
                                        key={product._id}
                                        className={`hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors ${isSelected ? 'bg-blue-50 dark:bg-blue-900/10' : ''
                                            }`}
                                    >
                                        {/* Checkbox */}
                                        {showBulkActions && (
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <input
                                                    type="checkbox"
                                                    checked={isSelected}
                                                    onChange={(e) => handleProductSelect(product._id, e.target.checked)}
                                                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                                />
                                            </td>
                                        )}

                                        {/* Product Info */}
                                        <td className="px-6 py-4">
                                            <div className="flex items-center">
                                                <div className="h-10 w-10 flex-shrink-0">
                                                    {product.images?.[0] ? (
                                                        <img
                                                            className="h-10 w-10 rounded-lg object-cover border border-gray-200 dark:border-gray-700"
                                                            src={product.images[0]}
                                                            alt={product.name}
                                                            loading="lazy"
                                                        />
                                                    ) : (
                                                        <div className="h-10 w-10 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                                                            <Package className="h-5 w-5 text-gray-400 dark:text-gray-600" />
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="ml-4">
                                                    <div className="text-sm font-medium text-gray-900 dark:text-gray-100 group">
                                                        <button
                                                            onClick={() => onView && onView(product._id)}
                                                            className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                                                        >
                                                            {product.name}
                                                        </button>
                                                    </div>
                                                    <div className="text-sm text-gray-500 dark:text-gray-400 truncate max-w-xs">
                                                        {product.description?.substring(0, 60) || 'No description'}
                                                        {product.description?.length > 60 && '...'}
                                                    </div>
                                                    <div className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                                                        SKU: {product.sku || 'N/A'}
                                                    </div>
                                                </div>
                                            </div>
                                        </td>

                                        {/* Category */}
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300">
                                                {product.category?.name || 'Uncategorized'}
                                            </span>
                                        </td>

                                        {/* Price */}
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                                                {formatPrice(product.price)}
                                            </div>
                                            {product.compareAtPrice && (
                                                <div className="text-xs text-gray-500 dark:text-gray-400 line-through">
                                                    {formatPrice(product.compareAtPrice)}
                                                </div>
                                            )}
                                        </td>

                                        {/* Stock */}
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <div className="text-sm text-gray-900 dark:text-gray-100 font-medium">
                                                    {product.stock || 0}
                                                </div>
                                                <div className="ml-2 w-16 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                                    <div
                                                        className={`h-2 rounded-full ${product.stock === 0 ? 'bg-red-500' :
                                                                (product.stock || 0) <= 10 ? 'bg-yellow-500' : 'bg-green-500'
                                                            }`}
                                                        style={{
                                                            width: `${Math.min(100, ((product.stock || 0) / 100) * 100)}%`
                                                        }}
                                                    />
                                                </div>
                                            </div>
                                        </td>

                                        {/* Rating */}
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            {getRatingStars(product.rating)}
                                            <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                                {product.reviewCount || 0} reviews
                                            </div>
                                        </td>

                                        {/* Status */}
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${statusInfo.color}`}>
                                                {statusInfo.icon}
                                                {statusInfo.text}
                                            </div>
                                        </td>

                                        {/* Actions */}
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                            <div className="flex items-center space-x-2">
                                                <button
                                                    onClick={() => onView && onView(product._id)}
                                                    className="p-1 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded transition-colors"
                                                    title="View"
                                                >
                                                    <Eye className="h-4 w-4" />
                                                </button>
                                                <button
                                                    onClick={() => onEdit && onEdit(product._id)}
                                                    className="p-1 text-gray-600 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400 hover:bg-green-50 dark:hover:bg-green-900/20 rounded transition-colors"
                                                    title="Edit"
                                                >
                                                    <Edit className="h-4 w-4" />
                                                </button>
                                                <button
                                                    onClick={() => onDelete && onDelete(product._id)}
                                                    className="p-1 text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-colors"
                                                    title="Delete"
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </button>
                                                <div className="relative group">
                                                    <button
                                                        className="p-1 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded transition-colors"
                                                        title="More options"
                                                    >
                                                        <MoreVertical className="h-4 w-4" />
                                                    </button>
                                                    <div className="absolute right-0 mt-1 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
                                                        <div className="py-1">
                                                            <button className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700">
                                                                Duplicate Product
                                                            </button>
                                                            <button className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700">
                                                                View Analytics
                                                            </button>
                                                            <button className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700">
                                                                Export Data
                                                            </button>
                                                            <div className="border-t border-gray-200 dark:border-gray-700">
                                                                <button className="w-full text-left px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20">
                                                                    Archive Product
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                    </tr>
                                )
                            })
                        )}
                    </tbody>
                </table>
            </div>

            {/* Table Footer */}
            <div className="bg-gray-50 dark:bg-gray-900 px-6 py-3 border-t border-gray-200 dark:border-gray-800">
                <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                        Showing <span className="font-medium">{sortedProducts.length}</span> of{' '}
                        <span className="font-medium">{sortedProducts.length}</span> products
                    </div>
                    <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-2">
                            <span className="text-sm text-gray-500 dark:text-gray-400">Rows per page:</span>
                            <select className="text-sm border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 rounded">
                                <option>10</option>
                                <option>25</option>
                                <option>50</option>
                                <option>100</option>
                            </select>
                        </div>
                        <div className="flex items-center space-x-2">
                            <button className="px-3 py-1 text-sm border border-gray-300 dark:border-gray-700 rounded hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed">
                                Previous
                            </button>
                            <span className="px-3 py-1 text-sm bg-blue-600 text-white rounded">1</span>
                            <button className="px-3 py-1 text-sm border border-gray-300 dark:border-gray-700 rounded hover:bg-gray-50 dark:hover:bg-gray-800">
                                Next
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

// ProductTable.propTypes = {
//   products: PropTypes.array.isRequired,
//   onDelete: PropTypes.func,
//   onEdit: PropTypes.func,
//   onView: PropTypes.func,
//   onSelect: PropTypes.func,
//   selectedProducts: PropTypes.array,
//   showBulkActions: PropTypes.bool
// }

// ProductTable.defaultProps = {
//   products: [],
//   selectedProducts: [],
//   showBulkActions: true
// }