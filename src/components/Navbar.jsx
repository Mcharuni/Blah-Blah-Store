import { Link, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
    const { totalItems } = useCart();
    const location = useLocation();

    return (
        <header className="navbar">
            <div className="container nav-content">
                <Link to="/" className="brand-logo">
                    Blah Blah Store<span className="brand-dot">.</span>
                </Link>

                <nav className="nav-links" aria-label="Main Navigation">
                    <Link
                        to="/"
                        className={`nav-link ${location.pathname === "/" ? "active" : ""}`}
                    >
                        Catalog
                    </Link>
                    <Link
                        to="/cart"
                        className={`nav-link cart-pill ${location.pathname === "/cart" ? "active" : ""}`}
                    >
                        Bag
                        <span className="cart-badge">{totalItems}</span>
                    </Link>
                </nav>
            </div>
        </header>
    );
}