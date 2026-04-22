import { useEffect } from 'react'
import { useCart } from '../context/CartContext'
import { Link } from 'react-router'

function Success() {
    const { clearCart } = useCart()

    useEffect(() => {
        clearCart()
    }, [])

    return (
        <div className="flex flex-col items-center justify-center ">
            <h1 className="text-4xl font-bold text-green-600">
                ¡Pago Exitoso!
            </h1>
            <p className="mt-4 text-lg">Gracias por tu compra.</p>
            <Link to="/" className="btn btn-primary mt-6">
                Volver a la tienda
            </Link>
        </div>
    )
}

export default Success
