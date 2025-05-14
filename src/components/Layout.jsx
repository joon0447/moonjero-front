import React from "react"
import Header from "./Layout/Header/Header"
import Footer from "./Layout/Footer/Footer"
import { Outlet } from 'react-router-dom'
import './Layout.css'

const Layout = () => {
    return (
        <div className="layout-container">
            <Header />
            <main className="main-content">
                <Outlet />
            </main>
            <Footer />
        </div>
    );
}

export default Layout;
