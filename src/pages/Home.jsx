import { useState, useMemo } from 'react'
import { useProducts } from '../api/useProducts'
import CardProduct from '../CardProducts/CardProduct'
import { useSearchParams } from 'react-router-dom' // Asegúrate que sea 'react-router-dom'

function Home() {
    const { products, loading, error } = useProducts()
    const [searchParams, setSearchParams] = useSearchParams()

    // Estados para los filtros
    const [searchTerm, setSearchTerm] = useState('')
    const [selectedCategory, setSelectedCategory] = useState('all')

    const currentPage = parseInt(searchParams.get('page')) || 1
    const itemsPerPage = 20
    const filteredProducts = useMemo(() => {
        if (!products) return []

        return products.filter((product) => {
            const matchesSearch = product.title
                .toLowerCase()
                .includes(searchTerm.toLowerCase())
            const matchesCategory =
                selectedCategory === 'all' ||
                product.category === selectedCategory

            return matchesSearch && matchesCategory
        })
    }, [products, searchTerm, selectedCategory])
    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage)
    const indexOfLastItem = currentPage * itemsPerPage
    const indexOfFirstItem = indexOfLastItem - itemsPerPage
    const currentProducts = filteredProducts.slice(
        indexOfFirstItem,
        indexOfLastItem,
    )

    const goToPage = (pageNumber) => {
        setSearchParams({ page: pageNumber })
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    const categories = [
        'all',
        ...new Set((products || []).map((p) => p.category)),
    ]

    return (
        <main className="bg-[#0A0A0A] min-h-screen pt-12 pb-20 px-6 text-white">
            <div className="max-w-7xl mx-auto">
                <header className="mb-12">
                    <h1 className="text-5xl md:text-7xl font-black tracking-tighter italic text-center uppercase">
                        E-Commerce<span className="text-[#00FF66]">.</span>
                    </h1>
                </header>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 p-6 border border-white/5 bg-white/5 rounded-xl ">
                    <div className=" flex flex-col gap-2">
                        <label className="text-[10px] uppercase font-bold text-[#00FF66]">
                            Buscar
                        </label>
                        <input
                            type="text"
                            placeholder="Nombre del producto..."
                            className="bg-black border border-white/10 p-3 text-sm focus:border-[#00FF66] outline-none transition"
                            onChange={(e) => {
                                setSearchTerm(e.target.value)
                                setSearchParams({ page: 1 })
                            }}
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <label className="text-[10px] uppercase font-bold text-[#00FF66]">
                            Categoría
                        </label>
                        <select
                            className="bg-black border border-white/10 p-3 text-sm focus:border-[#00FF66] outline-none appearance-none"
                            onChange={(e) => {
                                setSelectedCategory(e.target.value)
                                setSearchParams({ page: 1 })
                            }}
                        >
                            {categories.map((cat) => (
                                <option key={cat} value={cat}>
                                    {cat.toUpperCase()}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                {loading ? (
                    <div className="flex flex-col items-center py-20">
                        <div className="w-12 h-12 border-4 border-[#00FF66]/20 border-t-[#00FF66] rounded-full animate-spin"></div>
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-12">
                            {currentProducts.map((product) => (
                                <CardProduct
                                    key={product.id}
                                    product={product}
                                />
                            ))}
                        </div>

                        {currentProducts.length === 0 && (
                            <p className="text-center text-gray-500 py-20">
                                No se encontraron productos.
                            </p>
                        )}
                        {!loading && totalPages > 1 && (
                            <div className=" mx-auto flex justify-center mt-20">
                                {[...Array(totalPages)].map((_, index) => {
                                    const pageNum = index + 1
                                    const isActive = currentPage === pageNum
                                    return (
                                        <button
                                            key={pageNum}
                                            onClick={() => goToPage(pageNum)}
                                            className={`w-10 h-10 text-[10px] font-black transition-all border
                                                ${isActive ? 'bg-[#00FF66] border-[#00FF66] text-black' : 'border-white/10 text-gray-500 hover:text-white'}`}
                                        >
                                            {pageNum < 10
                                                ? `0${pageNum}`
                                                : pageNum}
                                        </button>
                                    )
                                })}
                            </div>
                        )}
                    </>
                )}
            </div>
        </main>
    )
}

export default Home
