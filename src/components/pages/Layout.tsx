import {Link, Outlet} from "react-router-dom";
import ChatWidget from "../ChatWidget.tsx";

export default function Layout() {
    return (

        <div className="d-flex flex-column min-vh-100">

            <nav className="navbar navbar-light bg-white shadow-sm px-4">
                <Link to="/" className="navbar-brand fw-bold text-dark">
                    emilink
                </Link>

                <Link to="/cart" className="position-relative text-dark fs-4">
                    <i className="bi bi-cart4"></i>
                </Link>
            </nav>

            <main className="container py-4 flex-grow-1">
                <Outlet />
            </main>

            <footer className="bg-light text-center py-3 border-top">
                © {new Date().getFullYear()} emilink
            </footer>

            <ChatWidget />
        </div>
    );
}