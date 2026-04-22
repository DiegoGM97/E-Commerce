import { useCart } from '../context/CartContext'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router'
import { FaTrash, FaPlus, FaMinus } from 'react-icons/fa'

function CartPage({}) {
    const { cartItems, cartTotal, updateQuantity, removeFromCart, clearCart } =
        useCart()

    const handleQuantityChange = (id, newQuantity) => {
        if (newQuantity < 1) return
        updateQuantity(id, newQuantity)
    }

    const handlePayment = async () => {
        try {
            const response = await fetch('/api/checkout', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ items: cartItems }),
            })

            const data = await response.json()

            if (data.url) {
                window.location.href = data.url
            } else {
                console.error('Error en la respuesta de Stripe:', data.error)
                alert('Hubo un problema al generar el pago.')
            }
        } catch (error) {
            console.error('Error al procesar el pago:', error)
            alert('Error de conexión con el servidor de pagos.')
        }
    }

    if (cartItems.length === 0) {
        return (
            <div className="min-h-[70vh] flex items-center justify-center px-6">
                <div className="text-center border border-white/5 bg-white/[0.02] p-12 md:p-20 rounded-3xl backdrop-blur-sm relative overflow-hidden">
                    <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#00FF66]/10 blur-[80px] rounded-full"></div>

                    <h1 className="text-4xl md:text-6xl font-black italic tracking-tighter text-white uppercase mb-8">
                        Carrito Vacío<span className="text-[#00FF66]">.</span>
                    </h1>

                    <p className="text-gray-500 text-[10px] font-bold uppercase tracking-[0.3em] mb-12">
                        No se han encontrado productos
                    </p>

                    <Link
                        to="/"
                        className="inline-block bg-[#00FF66] text-black px-10 py-4 text-[10px] font-black uppercase tracking-widest transition-all duration-300 hover:shadow-[0_0_25px_rgba(0,255,102,0.5)] hover:scale-105 active:scale-95"
                    >
                        Volver a la tienda
                    </Link>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-[#0A0A0A] text-white p-4 md:p-12">
            <div className="max-w-7xl mx-auto">
                <header className="mb-12">
                    <h1 className="text-5xl md:text-6xl font-black tracking-tighter italic uppercase">
                        Tu selección<span className="text-[#00FF66]">.</span>
                    </h1>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    <div className=" lg:col-span-2 space-y-4 overflow-y-auto max-h-[50vh]">
                        <AnimatePresence mode="popLayout">
                            {cartItems.map((item) => (
                                <motion.div
                                    key={item.id}
                                    layout
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -100 }}
                                    className=" bg-[#111111] border border-white/5 p-6 rounded-2xl flex flex-col md:flex-row items-center lg:gap-6 group hover:border-[#00FF66]/20 transition-all"
                                >
                                    <div className="w-24 h-24 bg-[#1A1A1A] rounded-xl flex-shrink-0 overflow-hidden border border-white/5">
                                        <img
                                            src={item.thumbnail}
                                            alt={item.title}
                                            className="w-full h-full object-contain p-2 transition-transform group-hover:scale-110"
                                        />
                                    </div>

                                    <div className="flex-1 text-center md:text-left">
                                        <h3 className="text-sm font-bold uppercase tracking-tight italic group-hover:text-[#00FF66] transition-colors">
                                            {item.title}
                                        </h3>
                                        <p className="text-[10px] text-gray-500 font-bold uppercase mt-1 tracking-widest">
                                            Precio por cada uno: ${item.price}
                                        </p>
                                    </div>

                                    <div className="flex items-center bg-[#0D0D0D] border border-white/10 rounded-lg p-1">
                                        <button
                                            onClick={() =>
                                                handleQuantityChange(
                                                    item.id,
                                                    item.quantity - 1,
                                                )
                                            }
                                            className="p-2 text-gray-500 hover:text-[#00FF66] disabled:opacity-20"
                                            disabled={item.quantity <= 1}
                                        >
                                            <FaMinus size={10} />
                                        </button>
                                        <span className="w-8 text-center text-[11px] font-black italic">
                                            {String(item.quantity).padStart(
                                                2,
                                                '0',
                                            )}
                                        </span>
                                        <button
                                            onClick={() =>
                                                handleQuantityChange(
                                                    item.id,
                                                    item.quantity + 1,
                                                )
                                            }
                                            className="p-2 text-gray-500 hover:text-[#00FF66]"
                                        >
                                            <FaPlus size={10} />
                                        </button>
                                    </div>

                                    <div className="flex flex-col items-center lg:flex-row  lg:items-center gap-2 min-w-[100px]">
                                        <p className="text-lg font-black italic text-[#00FF66] tracking-tighter">
                                            $
                                            {(
                                                item.price * item.quantity
                                            ).toFixed(2)}
                                        </p>
                                        <button
                                            onClick={(e) =>
                                                removeFromCart(e, item.id)
                                            }
                                            className=" text-red-500/50 hover:text-red-500 transition-colors"
                                        >
                                            <FaTrash size={14} />
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>

                    <div className="lg:col-span-1 flex flex-col items-center">
                        <div className="bg-[#111111] border border-white/5 p-8 rounded-[2rem] sticky top-24 w-full">
                            <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 mb-8">
                                Resumen del pedido
                            </h2>

                            <div className="space-y-4 mb-8">
                                <div className="flex justify-between text-[11px] font-bold uppercase tracking-tighter">
                                    <span className="text-gray-500">
                                        Subtotal
                                    </span>
                                    <span>${cartTotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-[11px] font-bold uppercase tracking-tighter">
                                    <span className="text-gray-500">Envio</span>
                                    <span className="text-[#00FF66]">
                                        Gratis!
                                    </span>
                                </div>
                            </div>

                            <div className="border-t border-white/5 pt-6 mb-8 flex justify-between items-end">
                                <span className="text-[11px] font-black uppercase italic">
                                    Total
                                </span>
                                <div className="text-right">
                                    <span className="text-4xl font-black italic text-[#00FF66] tracking-tighter">
                                        ${cartTotal.toFixed(2)}
                                    </span>
                                </div>
                            </div>

                            <button
                                onClick={handlePayment}
                                className="w-full bg-[#00FF66] text-black font-black uppercase py-5 rounded-2xl text-[10px] tracking-[0.3em] hover:brightness-90 active:scale-[0.98] transition-all"
                            >
                                Procesar Pago
                            </button>
                        </div>
                        <Link
                            to="/"
                            className="w-[200px] bg-[#00FF66]  text-center text-black font-black uppercase py-5 rounded-2xl text-[10px] tracking-[0.3em] hover:brightness-90 active:scale-[0.98] transition-all mt-5"
                        >
                            Volver a la tienda
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CartPage
