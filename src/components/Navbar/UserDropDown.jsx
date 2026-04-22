import { useAuth } from '../../context/AuthContext.jsx'
import toast from 'react-hot-toast'

function UserDropDown() {
    const { logout, userProfile } = useAuth()

    if (!userProfile) {
        return null
    }

    const handleLogout = async () => {
        try {
            await logout()
            toast.success('Hasta luego')
        } catch (error) {
            toast.error('Error al cerrar sesión')
        }
    }

    return (
        <div className="dropdown dropdown-end">
            <div
                tabIndex={0}
                role="button"
                className="flex items-center gap-3 group cursor-pointer p-1"
            >
                <div className="text-right hidden sm:block">
                    <p className="text-[#00FF66]/100 text-[11px] font-bold text-white uppercase tracking-tighter">
                        {userProfile.username}
                    </p>
                </div>
                <div className="w-8 h-8 rounded-sm border border-[#00FF66]/30 flex items-center justify-center bg-[#1A1A1A] group-hover:border-[#00FF66] transition-all overflow-hidden">
                    <svg
                        width="100%"
                        height="100%"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M12 15C8.8299 15 6.01077 16.5306 4.21597 18.906C3.82968 19.4172 3.63653 19.6728 3.64285 20.0183C3.64773 20.2852 3.81533 20.6219 4.02534 20.7867C4.29716 21 4.67384 21 5.4272 21H18.5727C19.3261 21 19.7028 21 19.9746 20.7867C20.1846 20.6219 20.3522 20.2852 20.3571 20.0183C20.3634 19.6728 20.1703 19.4172 19.784 18.906C17.9892 16.5306 15.17 15 12 15Z"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                        <path
                            d="M12 12C14.4853 12 16.5 9.98528 16.5 7.5C16.5 5.01472 14.4853 3 12 3C9.51469 3 7.49997 5.01472 7.49997 7.5C7.49997 9.98528 9.51469 12 12 12Z"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </div>
            </div>
            <ul
                tabIndex={0}
                className="dropdown-content mt-4 z-50 w-52 bg-[#111111] border border-white/10 p-2 shadow-2xl rounded-sm"
            >
                <li className="px-4 py-3 border-b border-white/5 mb-2">
                    <p className="text-[8px] font-black text-gray-500 uppercase tracking-[0.2em]">
                        Tipo de Usuario
                    </p>
                    <p className="text-[10px] font-bold text-white uppercase mt-1">
                        {userProfile.role === 'admin'
                            ? 'Administrador'
                            : 'Usuario'}
                    </p>
                </li>

                <li>
                    <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-[10px] font-black text-red-500 uppercase tracking-widest hover:bg-red-500 hover:text-white transition-all duration-200 mt-2 flex justify-between items-center group"
                    >
                        Cerrar Sesión
                        <span className="text-xs">⏻</span>
                    </button>
                </li>
            </ul>
        </div>
    )
}

export default UserDropDown
