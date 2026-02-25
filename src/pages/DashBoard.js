import { useEffect, useState, useCallback } from "react";
import API from "../api/api";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";
import LoadingSpinner from "../components/LoadingSpinner";

export default function Dashboard() {
    const [articles, setArticles] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const { user } = useAuth();

    const fetchMyArticles = useCallback(async () => {
        setLoading(true);
        try {
            const { data } = await API.get("/articles");
            // Filter to only show the logged-in user's articles
            const myArticles = data.filter(a => a.author_id === user?.id);
            setArticles(myArticles);
        } catch (err) {
            setError("Failed to load your articles.");
        } finally {
            setLoading(false);
        }
    }, [user]);

    useEffect(() => { if (user) fetchMyArticles(); }, [user, fetchMyArticles]);

    const del = async (id) => {
        if (!window.confirm("Are you sure you want to delete this article?")) return;
        try {
            await API.delete(`/articles/${id}`);
            fetchMyArticles();
        } catch (err) {
            setError("Failed to delete article.");
        }
    };

    return (
        <div className="container">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
                <h2 className="page-title" style={{ marginBottom: 0 }}>My Workspace</h2>
                <Link to="/create" className="primary-btn" style={{ width: "auto" }}>Write New Article</Link>
            </div>

            {error && <div className="error-message">{error}</div>}

            {loading && <LoadingSpinner />}

            {!loading && articles.length === 0 && (
                <div style={{ textAlign: "center", padding: 60, background: "white", borderRadius: 16 }}>
                    <p style={{ color: "var(--text-muted)", marginBottom: 20 }}>You haven't written any articles yet.</p>
                    <Link to="/create" className="primary-btn" style={{ width: "auto" }}>Get Started</Link>
                </div>
            )}

            <div className="article-list">
                {articles.map(a => (
                    <div key={a.id} className="card">
                        <h3>{a.title}</h3>
                        <p>{a.summary || "No summary available."}</p>
                        <div style={{ display: "flex", gap: 15, marginTop: 10 }}>
                            <Link to={`/article/${a.id}`} className="link" style={{ fontSize: "14px" }}>View</Link>
                            <Link to={`/edit/${a.id}`} className="link" style={{ fontSize: "14px", color: "var(--primary)" }}>Edit</Link>
                            <button onClick={() => del(a.id)} className="link" style={{ color: "var(--error)", border: "none", background: "none", cursor: "pointer", fontSize: "14px", padding: 0 }}>Delete</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}