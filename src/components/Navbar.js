import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
    const { user, logout } = useAuth();

    return (
        <nav className="navbar">
            <div className="container" style={{ display: "flex", justifyContent: "space-between", width: "100%", padding: 0 }}>
                <Link to="/" className="link" style={{ fontSize: "1.25rem", fontWeight: 700 }}>KnowledgeBase</Link>

                <div className="nav-links">
                    <Link to="/" className="link">Home</Link>
                    {user && (
                        <>
                            <Link to="/create" className="link">New Article</Link>
                            <Link to="/dashboard" className="link">My Articles</Link>
                            <button className="btn-danger" onClick={logout} style={{ padding: "6px 12px" }}>Logout</button>
                        </>
                    )}

                    {!user && (
                        <>
                            <Link to="/login" className="link">Login</Link>
                            <Link to="/signup" className="primary-btn" style={{ padding: "8px 16px", width: "auto" }}>Sign Up</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}