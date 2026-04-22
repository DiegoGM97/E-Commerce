import { useCart } from '../../context/CartContext'
import { Link } from 'react-router'

function Cart() {
    const { cartItems, cartCount, cartTotal, removeFromCart, clearCart } =
        useCart()

    const closeDropdown = () => {
        const dropdown = document.activeElement
        if (dropdown) {
            dropdown.blur()
        }
    }

    return (
        <div className="dropdown dropdown-end">
            <div
                tabIndex={0}
                role="button"
                className="text-[#00FF66] relative p-2 hover:scale-110 transition-transform"
            >
                <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.5"
                        d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                    />
                </svg>
                {cartCount > 0 && (
                    <span className="absolute top-0 right-0 bg-[#00FF66] text-black text-[9px] font-black px-1.5 py-0.5 rounded-full shadow-[0_0_10px_#00FF66]">
                        {cartCount}
                    </span>
                )}
            </div>
            <div
                tabIndex={0}
                className="dropdown-content mt-4 z-50 w-80 bg-[#111111] border border-white/10 p-6 shadow-2xl"
            >
                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-6">
                    Seleccion Actual
                </h3>
                {cartItems.length === 0 ? (
                    <p className="text-xs text-gray-600 uppercase italic">
                        El carrito esta vacio
                    </p>
                ) : (
                    <div className="space-y-4 max-h-60 overflow-y-auto pr-2">
                        {cartItems.map((item) => (
                            <div
                                key={item.id}
                                className="flex justify-between items-center border-b border-white/5 pb-4"
                            >
                                <div>
                                    <p className="text-[10px] font-bold text-white uppercase">
                                        {item.title}
                                    </p>
                                    <p className="text-[9px] text-[#00FF66] font-black italic mt-1">
                                        ${item.price}
                                    </p>
                                </div>
                                <button
                                    onMouseDown={(e) =>
                                        removeFromCart(e, item.id)
                                    }
                                    className="text-[9px] text-red-500 font-bold uppercase tracking-tighter hover:underline"
                                >
                                    Eliminar
                                </button>
                            </div>
                        ))}
                    </div>
                )}
                <div className="mt-6 pt-4 border-t border-white/10">
                    <div className="flex justify-between items-end mb-6">
                        <span className="text-[10px] font-black text-gray-500 uppercase">
                            Total
                        </span>
                        <span className="text-xl font-black italic text-[#00FF66]">
                            ${cartTotal.toFixed(2)}
                        </span>
                    </div>
                    <Link
                        onClick={closeDropdown}
                        to="/cart"
                        className="block w-full bg-[#00FF66] text-black text-[10px] font-black uppercase py-3 text-center tracking-[0.2em] hover:brightness-90 transition-all"
                    >
                        Ir al Carrito
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default Cart
