import { Link } from 'react-router'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { motion } from 'framer-motion'

const CardProduct = ({ product }) => {
    const { id, title, price, images, description, stock } = product
    const { isAuthenticated } = useAuth()
    const { addToCart } = useCart()

    const handleAddToCart = (event) => {
        event.preventDefault()
        event.stopPropagation()
        if (stock > 0) addToCart(product)
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="w-full flex justify-center"
        >
            <div className="group relative bg-[#111111] border border-white/5 rounded-2xl overflow-hidden transition-all duration-500 hover:border-[#00FF66]/30 hover:shadow-[0_0_30px_rgba(0,255,102,0.05)] w-full max-w-[180px] lg:max-w-[280px]">
                <Link to={`/detailProduct/${id}`} className="block">
                    <figure className="relative aspect-square overflow-hidden bg-[#1A1A1A] p-4">
                        <img
                            className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-110"
                            src={images[0]}
                            alt={title}
                        />
                        {stock > 0 && stock < 5 && (
                            <span className="absolute top-4 left-4 bg-[#00FF66] text-black text-[8px] font-black uppercase px-2 py-1 rounded-sm tracking-widest z-10">
                                Limite
                            </span>
                        )}
                    </figure>

                    <div className="p-5 flex flex-col gap-3">
                        <div className="flex justify-between items-start gap-2">
                            <h2 className="text-sm font-bold text-white uppercase tracking-tight italic line-clamp-1 group-hover:text-[#00FF66] transition-colors">
                                {title}
                            </h2>
                            <span className="text-[#00FF66] font-black italic text-lg tracking-tighter">
                                ${price}
                            </span>
                        </div>

                        <p className="text-[10px] text-gray-500 font-medium line-clamp-2 uppercase tracking-wide leading-relaxed">
                            {description}
                        </p>

                        <button
                            onClick={handleAddToCart}
                            disabled={stock === 0 || !isAuthenticated}
                            className={`mt-2 w-full py-3 text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-300 border
                                ${
                                    stock === 0 || !isAuthenticated
                                        ? 'border-white/10 text-gray-600 cursor-not-allowed'
                                        : 'border-[#00FF66]/20 text-[#00FF66] hover:bg-[#00FF66] hover:text-black hover:shadow-[0_0_15px_rgba(0,255,102,0.2)]'
                                }`}
                        >
                            {stock === 0
                                ? 'Sin stock'
                                : !isAuthenticated
                                  ? 'Iniciar sesión'
                                  : 'Agregar al carrito'}
                        </button>
                    </div>
                </Link>
            </div>
        </motion.div>
    )
}

export default CardProduct
