import { Link } from 'react-router'
import AuthButton from './AuthButton'
import Cart from './NavCart'
import UserDropDown from './UserDropDown'
import { useAuth } from '../../context/AuthContext'

function Navbar() {
    const { isAdmin } = useAuth()

    return (
        <header className="sticky top-0 left-0 right-0 z-50 bg-[#0D0D0D] border-b border-white/5">
            <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-center">
                <div className="flex-1 w-[200px]">
                    <Link
                        to="/"
                        className="text-sm text-white lg:text-xl font-black tracking-tighter italic uppercase"
                    >
                        E-Commerce<span className="text-[#00FF66]">.</span>
                    </Link>
                </div>

                <div className=" gap-4 flex lg:flex items-center  lg:gap-8">
                    <AuthButton />
                </div>

                <div className="flex-1 flex items-center justify-end gap-4">
                    {isAdmin && (
                        <Link
                            to="/admin"
                            className="text-[10px] font-black text-[#00FF66] border border-[#00FF66]/30 px-3 py-1.5 rounded-sm hover:bg-[#00FF66] hover:text-black transition-all uppercase tracking-widest"
                        >
                            Dashboard
                        </Link>
                    )}
                    <Cart />
                    <UserDropDown />
                </div>
            </nav>
        </header>
    )
}
export default Navbar
