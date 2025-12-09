'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import ProductForm from '@/components/products/ProductForm'

export default function AddProductPage() {
    const [categories, setCategories] = useState([])
    const [loading, setLoading] = useState(false)
    const router = useRouter()

    useEffect(() => {
        fetchCategories()
    }, [])

    const fetchCategories = async () => {
        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/categories`)
            if (response.ok) {
                const data = await response.json()
                setCategories(data)
            }
        } catch (error) {
            console.error('Error fetching categories:', error)
        }
    }

    const handleSubmit = async (productData) => {
        setLoading(true)
        try {
            const token = localStorage.getItem('seller_token')
            const formData = new FormData()

            // Append product data
            Object.keys(productData).forEach(key => {
                if (key === 'images' && productData[key]) {
                    productData[key].forEach((file, index) => {
                        formData.append('images', file)
                    })
                } else {
                    formData.append(key, productData[key])
                }
            })

            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`
                },
                body: formData
            })

            if (response.ok) {
                router.push('/dashboard/products')
            } else {
                const error = await response.json()
                alert(error.message || 'Failed to add product')
            }
        } catch (error) {
            console.error('Error adding product:', error)
            alert('Network error')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div>
            <h1 className="text-2xl font-bold text-gray-800 mb-6">Add New Product</h1>
            <div className="bg-white p-6 rounded-lg shadow">
                <ProductForm
                    categories={categories}
                    onSubmit={handleSubmit}
                    loading={loading}
                />
            </div>
        </div>
    )
}