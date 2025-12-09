'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import ProductTable from '@/components/products/ProductTable'
import { PlusIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline'

export default function ProductsPage() {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [searchTerm, setSearchTerm] = useState('')
    const router = useRouter()

    useEffect(() => {
        fetchProducts()
    }, [])

    const fetchProducts = async () => {
        try {
            const token = localStorage.getItem('seller_token')
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products/seller`, {
                headers: { 'Authorization': `Bearer ${token}` }
            })

            if (response.ok) {
                const data = await response.json()
                setProducts(data)
            }
        } catch (error) {
            console.error('Error fetching products:', error)
        } finally {
            setLoading(false)
        }
    }

    const handleDelete = async (productId) => {
        if (!confirm('Are you sure you want to delete this product?')) return

        try {
            const token = localStorage.getItem('seller_token')
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products/${productId}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            })

            if (response.ok) {
                setProducts(products.filter(p => p._id !== productId))
            }
        } catch (error) {
            console.error('Error deleting product:', error)
        }
    }

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category?.name.toLowerCase().includes(searchTerm.toLowerCase())
    )

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
        )
    }

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-800">Products</h1>
                <button
                    onClick={() => router.push('/dashboard/products/add')}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700"
                >
                    <PlusIcon className="h-5 w-5" />
                    Add Product
                </button>
            </div>

            <div className="bg-white p-6 rounded-lg shadow mb-6">
                <div className="flex gap-4 mb-6">
                    <div className="flex-1 relative">
                        <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search products..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10 pr-4 py-2 border rounded-lg w-full"
                        />
                    </div>
                </div>

                <ProductTable
                    products={filteredProducts}
                    onDelete={handleDelete}
                    onEdit={(id) => router.push(`/dashboard/products/edit/${id}`)}
                />
            </div>
        </div>
    )
}