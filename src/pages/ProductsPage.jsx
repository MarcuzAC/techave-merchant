import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, Search } from 'lucide-react'
import ProductTable from '../components/products/ProductTable'
import { authApi } from '../api/auth'

export default function ProductsPage() {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [searchTerm, setSearchTerm] = useState('')
    const [error, setError] = useState('')
    const navigate = useNavigate()

    useEffect(() => {
        fetchProducts()
    }, [])

    const fetchProducts = async () => {
        try {
            setLoading(true)
            // Using axios from our authApi instance
            const response = await authApi.getProducts()
            setProducts(response.data || response)
        } catch (err) {
            console.error('Error fetching products:', err)
            setError('Failed to load products. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    const handleDelete = async (productId) => {
        if (!window.confirm('Are you sure you want to delete this product?')) return

        try {
            const token = localStorage.getItem('seller_token')
            const response = await fetch(`${import.meta.env.VITE_API_URL}/products/${productId}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            })

            if (response.ok) {
                setProducts(products.filter(p => p._id !== productId))
            } else {
                const errorData = await response.json()
                console.error('Delete failed:', errorData)
            }
        } catch (error) {
            console.error('Error deleting product:', error)
            alert('Failed to delete product. Please try again.')
        }
    }

    const filteredProducts = products.filter(product =>
        product.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description?.toLowerCase().includes(searchTerm.toLowerCase())
    )

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        )
    }

    return (
        <div className="p-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                <div>
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Products</h1>
                    <p className="text-gray-600 mt-1">
                        Manage your products ({filteredProducts.length} of {products.length})
                    </p>
                </div>
                <button
                    onClick={() => navigate('/dashboard/products/add')}
                    className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-5 py-3 rounded-lg flex items-center gap-2 hover:from-blue-700 hover:to-indigo-800 transition-all duration-200 shadow-md hover:shadow-lg"
                >
                    <Plus className="h-5 w-5" />
                    Add Product
                </button>
            </div>

            {error && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-red-600">{error}</p>
                    <button
                        onClick={fetchProducts}
                        className="mt-2 text-sm text-red-700 hover:text-red-900 underline"
                    >
                        Try Again
                    </button>
                </div>
            )}

            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="p-6 border-b border-gray-200">
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="flex-1 relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search products by name, category, or description..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-10 pr-4 py-3 border border-gray-300 rounded-lg w-full focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                            />
                        </div>
                        <div className="flex gap-2">
                            <select
                                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                defaultValue=""
                                onChange={(e) => {
                                    // Add category filter logic here
                                    console.log('Category filter:', e.target.value)
                                }}
                            >
                                <option value="">All Categories</option>
                                <option value="electronics">Electronics</option>
                                <option value="clothing">Clothing</option>
                                <option value="home">Home & Garden</option>
                            </select>
                            <select
                                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                defaultValue=""
                                onChange={(e) => {
                                    // Add status filter logic here
                                    console.log('Status filter:', e.target.value)
                                }}
                            >
                                <option value="">All Status</option>
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                                <option value="out-of-stock">Out of Stock</option>
                            </select>
                        </div>
                    </div>
                </div>

                {filteredProducts.length === 0 ? (
                    <div className="p-12 text-center">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
                            <Search className="h-8 w-8 text-gray-400" />
                        </div>
                        <h3 className="text-lg font-medium text-gray-900 mb-2">
                            {products.length === 0 ? 'No products yet' : 'No matching products'}
                        </h3>
                        <p className="text-gray-500 mb-6">
                            {products.length === 0
                                ? 'Get started by adding your first product.'
                                : 'Try adjusting your search or filter to find what you\'re looking for.'}
                        </p>
                        {products.length === 0 && (
                            <button
                                onClick={() => navigate('/dashboard/products/add')}
                                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
                            >
                                Add Your First Product
                            </button>
                        )}
                    </div>
                ) : (
                    <ProductTable
                        products={filteredProducts}
                        onDelete={handleDelete}
                        onEdit={(id) => navigate(`/dashboard/products/edit/${id}`)}
                    />
                )}
            </div>
        </div>
    )
}