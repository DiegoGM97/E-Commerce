import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { useProducts } from '../api/useProducts'
import { useCart } from '../context/CartContext'

function DetailProduct() {
    const { id } = useParams()
    const { products, loading } = useProducts()
    const { addToCart } = useCart()
    const [product, setProduct] = useState(null)

    useEffect(() => {
        if (products.length > 0) {
            const found = products.find((p) => String(p.id) === String(id))
            setProduct(found)
        }
    }, [id, products])

    if (loading) return <div className="loading loading-spinner"></div>
    if (!product)
        return <div className="mt-10 text-center">Producto no encontrado</div>

    return (
        <>
            {loading ? (
                <div className="min-h-[60vh] flex items-center justify-center">
                    <div className="w-10 h-10 border-2 border-[#00FF66]/20 border-t-[#00FF66] rounded-full animate-spin"></div>
                </div>
            ) : (
                <div className="mt-12 flex flex-col md:flex-row gap-12 items-center lg:items-start max-w-7xl mx-auto px-6">
                    <div className="w-full md:w-1/2">
                        <div className="bg-[#111111] rounded-[2.5rem] border border-white/5 p-8 aspect-square flex items-center justify-center overflow-hidden">
                            <img
                                className="w-full h-full object-contain transition-transform duration-700 hover:scale-110"
                                src={product.images[0]}
                                alt={product.title}
                            />
                        </div>
                    </div>

                    <section className="w-full md:w-1/2 flex flex-col gap-8 py-4">
                        <header>
                            <h1 className="text-5xl md:text-7xl font-black tracking-tighter italic uppercase text-white leading-none">
                                {product.title}
                                <span className="text-[#00FF66]">.</span>
                            </h1>
                            <div className="mt-6 flex items-baseline gap-4">
                                <span className="text-4xl font-black italic text-[#00FF66] tracking-tighter">
                                    ${product.price}
                                </span>
                                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] border-l border-white/10 pl-4">
                                    Stock: {product.stock}
                                </span>
                            </div>
                        </header>

                        <div className="space-y-6">
                            <p className="text-[11px] text-gray-400 font-medium leading-relaxed uppercase tracking-wider max-w-md">
                                {product.description}
                            </p>
                        </div>

                        <div className="mt-4">
                            <button
                                onClick={() => addToCart(product)}
                                className="w-full md:w-max px-12 py-5 bg-[#00FF66] text-black font-black uppercase text-[10px] tracking-[0.3em] rounded-2xl hover:brightness-90 active:scale-[0.98] transition-all shadow-[0_0_30px_rgba(0,255,102,0.1)]"
                            >
                                Agregar al carrito
                            </button>
                        </div>
                    </section>
                </div>
            )}
        </>
    )
}

export default DetailProduct
