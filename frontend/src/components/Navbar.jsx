import { Link } from "react-router";

function Navbar() {
    return (
        <nav>
            <Link to="/">
                <h2>FindIt AI</h2>
            </Link>

            <Link to="/">Home</Link>
            <Link to="/items">Browse Items</Link>
            <Link to="/report">Report an Item</Link>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/admin">Admin</Link>
        </nav>
    );
}

export default Navbar;