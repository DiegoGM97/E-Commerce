import { createContext, useContext, useEffect, useState } from 'react'
import appFirebase from '../../credenciales'
import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    updateProfile,
} from 'firebase/auth'
import { getFirestore, doc, getDoc } from 'firebase/firestore'

const auth = getAuth(appFirebase)
const db = getFirestore(appFirebase)
const AuthContext = createContext()

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null)
    const [userProfile, setUserProfile] = useState(null)
    const [authLoading, setAuthLoading] = useState(true)

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            setUser(currentUser)

            if (currentUser) {
                const profileRef = doc(db, 'users', currentUser.uid)
                const profileSnap = await getDoc(profileRef)

                if (profileSnap.exists()) {
                    setUserProfile(profileSnap.data())
                } else {
                    setUserProfile(null)
                }
            } else {
                setUserProfile(null)
            }

            setAuthLoading(false)
        })

        return () => unsubscribe()
    }, [])

    const signup = async (email, password, username) => {
        const userCredential = await createUserWithEmailAndPassword(
            auth,
            email,
            password,
        )
        const createdUser = userCredential.user

        if (username) {
            await updateProfile(createdUser, { displayName: username })
        }

        return createdUser
    }

    const login = async (email, password) => {
        const loginUser = await signInWithEmailAndPassword(
            auth,
            email,
            password,
        )
        return loginUser.user
    }

    const logout = async () => {
        await signOut(auth)
    }

    const isAdmin = userProfile?.role === 'admin'
    const isAuthenticated = !!user

    return (
        <AuthContext.Provider
            value={{
                user,
                userProfile,
                isAdmin,
                isAuthenticated,
                authLoading,
                signup,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const context = useContext(AuthContext)
    if (!context) throw new Error('useAuth must be used within AuthProvider')
    return context
}
