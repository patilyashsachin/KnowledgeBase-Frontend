import { useEffect, useState } from "react";
import API from "../api/api";
import { useParams, Link } from "react-router-dom";
import LoadingSpinner from "../components/LoadingSpinner";
import { useAuth } from "../context/AuthContext";

export default function ArticleDetail() {
    const { id } = useParams();
    const [article, setArticle] = useState(null);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();

    useEffect(() => {
        const fetch = async () => {
            try {
                const { data } = await API.get(`/articles/${id}`);
                setArticle(data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetch();
    }, [id]);

    if (loading) return <div className="container"><LoadingSpinner /></div>;
    if (!article) return <div className="container"><h2>Article not found</h2></div>;

    return (
        <div className="container">
            <div className="article-detail">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                    <h1 className="page-title" style={{ marginBottom: 0 }}>{article.title}</h1>
                    {user && user.id === article.author_id && (
                        <Link to={`/edit/${article.id}`} className="primary-btn" style={{ width: "auto" }}>Edit Article</Link>
                    )}
                </div>
                <div className="card-meta" style={{ marginBottom: 30, borderBottom: "1px solid #f1f5f9", paddingBottom: 15 }}>
                    Posted by <b>{article.username}</b> in <b>{article.category}</b>
                </div>
                {article.summary && (
                    <div style={{ fontStyle: "italic", color: "var(--text-muted)", marginBottom: 30, padding: 20, background: "#f8fafc", borderRadius: 8 }}>
                        {article.summary}
                    </div>
                )}
                <div className="article-content" dangerouslySetInnerHTML={{ __html: article.content }} />
            </div>
        </div>
    )
}