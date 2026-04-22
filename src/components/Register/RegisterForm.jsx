import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { FaEye, FaEyeSlash } from 'react-icons/fa'
import { useNavigate } from 'react-router'
import toast from 'react-hot-toast'
import { useAuth } from '../../context/AuthContext.jsx'
import { getFirestore, doc, setDoc } from 'firebase/firestore'
import appFirebase from '../../../credenciales'

const db = getFirestore(appFirebase)
function RegisterForm() {
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm({
        mode: 'onChange',
    })
    const [showPassword, setShowPassword] = useState(false)

    const [loading, setLoading] = useState(false)
    const [firebaseError, setFirebaseError] = useState('')
    const navigate = useNavigate()

    const { signup } = useAuth()

    const onSubmit = async (formData) => {
        setFirebaseError('')
        setLoading(true)

        const { username, email, password } = formData

        try {
            const user = await signup(email, password, username)

            await setDoc(doc(db, 'users', user.uid), {
                username,
                email,
                role: 'user',
                createdAt: new Date().toISOString(),
            })
            toast.success('¡Registro exitoso! Bienvenido.')
            reset()
            navigate('/')
        } catch (error) {
            toast.error('Error al registrarse')
            console.error('Error registrando usuario:', error)
            setFirebaseError(error.message || 'Error al registrarse')
        } finally {
            setLoading(false)
        }
    }

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="mt-8 flex flex-col gap-6 max-w-[450px] mx-auto bg-[#111111] p-10 rounded-[2.5rem] border border-white/5 shadow-2xl"
        >
            <div className="mb-2">
                <h2 className="text-[10px] font-black text-[#00FF66] uppercase tracking-[0.3em]">
                    Registro del sistema
                </h2>
                <div className="h-[1px] w-10 bg-[#00FF66] mt-2 shadow-[0_0_8px_#00FF66]"></div>
            </div>
            <div className="flex flex-col gap-2">
                <label className="text-[9px] font-black text-gray-500 uppercase tracking-widest ml-1">
                    Nombre de usuario
                </label>
                <input
                    {...register('username', {
                        required: 'El nombre de usuario es obligatorio',
                        minLength: { value: 3, message: 'Mínimo 3 caracteres' },
                        maxLength: {
                            value: 20,
                            message: 'Máximo 20 caracteres',
                        },
                    })}
                    className={`bg-[#0D0D0D] p-4 rounded-xl border-2 transition-all outline-none text-sm font-medium text-white placeholder:text-gray-700
                ${errors.username ? 'border-red-500/50 focus:border-red-500' : 'border-transparent focus:border-[#00FF66]/50'}`}
                    type="text"
                    placeholder="Diego..."
                    autoComplete="username"
                />
                {errors?.username && (
                    <span className="text-[10px] text-red-500 font-bold uppercase tracking-tighter ml-1">
                        ! {errors.username.message}
                    </span>
                )}
            </div>
            <div className="flex flex-col gap-2">
                <label className="text-[9px] font-black text-gray-500 uppercase tracking-widest ml-1">
                    Correo Electronico
                </label>
                <input
                    {...register('email', {
                        required: 'El correo es obligatorio',
                        pattern: {
                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            message: 'Email inválido',
                        },
                    })}
                    className={`bg-[#0D0D0D] p-4 rounded-xl border-2 transition-all outline-none text-sm font-medium text-white placeholder:text-gray-700
                ${errors.email ? 'border-red-500/50 focus:border-red-500' : 'border-transparent focus:border-[#00FF66]/50'}`}
                    type="email"
                    placeholder="Email@gmail.com"
                    autoComplete="email"
                />
                {errors?.email && (
                    <span className="text-[10px] text-red-500 font-bold uppercase tracking-tighter ml-1">
                        ! {errors.email.message}
                    </span>
                )}
            </div>
            <div className="flex flex-col gap-2">
                <label className="text-[9px] font-black text-gray-500 uppercase tracking-widest ml-1">
                    Contraseña
                </label>
                <div className="relative">
                    <input
                        {...register('password', {
                            required: 'La contraseña es obligatoria',
                            minLength: {
                                value: 6,
                                message: 'Mínimo 6 caracteres',
                            },
                        })}
                        className={`w-full bg-[#0D0D0D] p-4 rounded-xl border-2 transition-all outline-none text-sm font-medium text-white placeholder:text-gray-700
                    ${errors.password ? 'border-red-500/50 focus:border-red-500' : 'border-transparent focus:border-[#00FF66]/50'}`}
                        type={showPassword ? 'text' : 'password'}
                        placeholder="••••••••"
                        autoComplete="new-password"
                    />
                    <button
                        onClick={() => setShowPassword((prev) => !prev)}
                        type="button"
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 hover:text-[#00FF66] transition-colors"
                    >
                        {showPassword ? (
                            <FaEyeSlash size={18} />
                        ) : (
                            <FaEye size={18} />
                        )}
                    </button>
                </div>
                {errors?.password && (
                    <span className="text-[10px] text-red-500 font-bold uppercase tracking-tighter ml-1">
                        ! {errors.password.message}
                    </span>
                )}
            </div>
            {firebaseError && (
                <div className="bg-red-500/10 border border-red-500/20 p-3 rounded-lg">
                    <p className="text-red-500 text-[10px] font-black uppercase tracking-widest text-center italic">
                        {firebaseError}
                    </p>
                </div>
            )}
            <button
                className="mt-4 w-full py-4 bg-[#00FF66] text-black font-black uppercase text-[11px] tracking-[0.3em] rounded-xl hover:brightness-90 active:scale-[0.98] transition-all shadow-[0_0_20px_rgba(0,255,102,0.15)] disabled:opacity-50 disabled:cursor-not-allowed"
                type="submit"
                disabled={loading}
            >
                {loading ? 'Registrando...' : 'Registrarse'}
            </button>
        </form>
    )
}

export default RegisterForm
