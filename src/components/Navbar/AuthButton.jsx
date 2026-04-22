import { Link } from 'react-router'
import { useAuth } from '../../context/AuthContext.jsx'

function AuthButton() {
    const { user, authLoading } = useAuth()

    if (authLoading) {
        return null
    }

    if (user) {
        return null
    }

    return (
        <div className="flex items-center gap-6">
            <Link
                to="/login"
                className="text-gray-500 text-[11px] font-bold uppercase tracking-[0.2em] hover:text-[#00FF66] transition-colors"
            >
                Login
            </Link>
            <span className="text-white/10 text-xs">/</span>
            <Link
                to="/register"
                className="text-gray-500 text-[11px] font-bold uppercase tracking-[0.2em] hover:text-[#00FF66] transition-colors"
            >
                Register
            </Link>
        </div>
    )
}

export default AuthButton
