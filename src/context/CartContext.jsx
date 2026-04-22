import { g } from 'framer-motion/client'
import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const CartContext = createContext()
const STORAGE_KEY = 'ecommerce_cart'

export function CartProvider({ children }) {
    const [cartItems, setCartItems] = useState(() => {
        try {
            const saved = window.localStorage.getItem(STORAGE_KEY)
            return saved ? JSON.parse(saved) : []
        } catch {
            return []
        }
    })

    useEffect(() => {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems))
    }, [cartItems])

    const addToCart = (product) => {
        setCartItems((current) => {
            const existing = current.find((item) => item.id === product.id)
            if (existing) {
                return current.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item,
                )
            }
            return [...current, { ...product, quantity: 1 }]
        })
    }

    const removeFromCart = (e, id) => {
        if (e && e.stopPropagation) {
            e.stopPropagation()
            e.preventDefault()
        }
        setCartItems((current) => current.filter((item) => item.id !== id))
    }

    const updateQuantity = (id, quantity) => {
        setCartItems((current) =>
            current
                .map((item) =>
                    item.id === id
                        ? { ...item, quantity: Math.max(1, quantity) }
                        : item,
                )
                .filter((item) => item.quantity > 0),
        )
    }

    const clearCart = () => {
        setCartItems([])
    }

    const cartCount = useMemo(
        () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
        [cartItems],
    )

    const cartTotal = useMemo(
        () =>
            cartItems.reduce(
                (sum, item) => sum + item.price * item.quantity,
                0,
            ),
        [cartItems],
    )

    return (
        <CartContext.Provider
            value={{
                cartItems,
                cartCount,
                cartTotal,
                addToCart,
                removeFromCart,
                updateQuantity,
                clearCart,
            }}
        >
            {children}
        </CartContext.Provider>
    )
}

export function useCart() {
    const context = useContext(CartContext)
    if (!context) throw new Error('useCart must be used within CartProvider')
    return context
}
