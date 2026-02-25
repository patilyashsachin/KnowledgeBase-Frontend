import { useEffect, useState } from "react";
import API from "../api/api";
import { Link } from "react-router-dom";
import LoadingSpinner from "../components/LoadingSpinner";

export default function Home() {
    const [articles, setArticles] = useState([]);
    const [search, setSearch] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const fetchArticles = async () => {
        setError("");
        setLoading(true);
        try {
            const { data } = await API.get(`/articles?search=${search}`);
            setArticles(data);
        } catch (err) {
            setError("Failed to load articles. Please check your connection.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchArticles(); }, []);

    return (
        <div className="container">
            <h2 className="page-title">Discover Knowledge</h2>

            {error && <div className="error-message">{error}</div>}

            <div className="search-container">
                <input
                    className="form-input"
                    placeholder="Search by title or content..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && fetchArticles()}
                />
                <button className="primary-btn" onClick={fetchArticles} style={{ width: "auto" }}>Search</button>
            </div>

            {loading && <LoadingSpinner />}

            {!loading && articles.length === 0 && !error && (
                <p style={{ textAlign: "center", color: "var(--text-muted)", marginTop: 40 }}>No articles found.</p>
            )}

            <div className="article-list">
                {articles.map(a => (
                    <div key={a.id} className="card">
                        <h3>{a.title}</h3>
                        <p>{a.summary || a.content.substring(0, 100) + "..."}</p>
                        <div className="card-meta">
                            <span><b>{a.username}</b> in <b>{a.category}</b></span>
                        </div>
                        <Link to={`/article/${a.id}`} className="link" style={{ fontWeight: 600 }}>Read Full Article →</Link>
                    </div>
                ))}
            </div>
        </div>
    );
}