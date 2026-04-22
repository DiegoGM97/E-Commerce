import { getAllProducts, getProductsByCategory } from './Products'
import { useEffect, useState } from 'react'

export const useProducts = (category = null) => {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true)
                setError(null)
                let data
                if (category) {
                    data = await getProductsByCategory(category)
                } else {
                    data = await getAllProducts()
                }

                setProducts(data)
            } catch (err) {
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }
        fetchProducts()
    }, [category])
    return { products, loading, error }
}
