import { Link } from 'react-router-dom';


export default function Navbar() {


    return (
        <nav className="navbar">
            <div className="logo">Medi-Care</div>

            <div className="nav-links">
                <Link to="/products">Products</Link>
                <Link to="/cart">Cart</Link>
                <Link to="/login">Login</Link>
                <Link to="/register">Register</Link>
                <Link to="/">Home</Link>
            </div>
        </nav>
    );
}