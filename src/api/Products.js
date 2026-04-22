const URL = 'https://dummyjson.com'

export const getAllProducts = async () => {
    const res = await fetch(`${URL}/products?limit=0`)
    if (!res.ok) {
        throw new Error('Error al cargar los productos')
    }
    const data = await res.json()
    return data.products
}

export const getProductById = async (id) => {
    const res = await fetch(`${URL}/products/${id}`)
    if (!res.ok) {
        throw new Error('Error al cargar el producto')
    }
    const data = await res.json()
    return data
}

export const getProductsByCategory = async (category) => {
    const res = await fetch(`${URL}/products/category/${category}`)
    if (!res.ok) {
        throw new Error('Error al cargar los productos por categoría')
    }
    const data = await res.json()
    return data.products
}

export const searchProducts = async (query) => {
    const res = await fetch(
        `${URL}/products/search?q=${encodeURIComponent(query)}`,
    )
    if (!res.ok) {
        throw new Error('Error al buscar productos')
    }
    const data = await res.json()
    return data.products
}
