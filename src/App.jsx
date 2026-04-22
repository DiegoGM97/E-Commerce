import { Routes, Route } from 'react-router'
import Layout from './layout/Layout'
import Home from './pages/Home'
import { Toaster } from 'react-hot-toast'
import Registrarse from './pages/Registrarse'
import Login from './pages/Login'
import CartPage from './pages/Cart'
import Success from './pages/Suc'
import DetailProduct from './pages/DetailProduct'

function App() {
    return (
        <>
            <Toaster
                position="top-center gap-2"
                reverseOrder={false}
                toastOptions={{
                    duration: 1500,
                    style: {
                        borderRadius: '8px',
                        background: '#000000',
                        color: '#fff',
                    },
                }}
            />

            <Routes>
                <Route element={<Layout />}>
                    <Route path="/" element={<Home />}></Route>
                    <Route path="/register" element={<Registrarse />}></Route>
                    <Route path="/login" element={<Login />}></Route>
                    <Route path="/success" element={<Success />}></Route>
                    <Route path="/cart" element={<CartPage />}></Route>
                    <Route
                        path="/detailProduct/:id"
                        element={<DetailProduct />}
                    ></Route>
                </Route>
            </Routes>
        </>
    )
}

export default App
