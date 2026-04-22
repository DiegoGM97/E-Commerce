import { useCallback } from 'react'

function ProductContext() {
    const getProductById = useCallback(async (id) => {
        try {
            const response = await fetch(`/api/products/${id}`)
            const data = await response.json()
            return data
        } catch (error) {
            console.error('Error al obtener el producto:', error)
            return null
        }
    }, [])

    return (
        <ProductContext.Provider value={{ getProductById }}>
            {children}
        </ProductContext.Provider>
    )
}

export default ProductContext
