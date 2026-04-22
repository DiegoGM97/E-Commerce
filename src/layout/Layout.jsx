import Navbar from '../components/Navbar/Navbar'
import { Outlet } from 'react-router'
function Layout() {
    return (
        <div className=" w-full  mx-auto md:max-w-[1440px] ">
            <Navbar />
            <main className="overflow-hidden ">
                <Outlet />
            </main>
        </div>
    )
}

export default Layout
