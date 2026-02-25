import { useState, useEffect, useCallback } from "react";
import API from "../api/api";
import { useNavigate, useParams } from "react-router-dom";
import LoadingSpinner from "../components/LoadingSpinner";

export default function EditArticle() {
    const { id } = useParams();
    const [form, setForm] = useState({
        title: "",
        summary: "",
        category: "",
        content: "",
    });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const [aiLoading, setAiLoading] = useState(false);
    const navigate = useNavigate();

    const fetchArticle = useCallback(async () => {
        try {
            const { data } = await API.get(`/articles/${id}`);
            setForm({
                title: data.title || "",
                summary: data.summary || "",
                category: data.category || "",
                content: data.content || "",
            });
        } catch (err) {
            setError("Failed to load article details.");
        } finally {
            setFetching(false);
        }
    }, [id]);

    useEffect(() => {
        fetchArticle();
    }, [fetchArticle]);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleImprove = async () => {
        if (!form.content) {
            setError("Please add content first.");
            return;
        }
        setAiLoading(true);
        setError("");
        try {
            const { data } = await API.post("/ai/improve", { content: form.content });
            setForm({ ...form, content: data.improvedContent });
        } catch (err) {
            setError("Failed to improve content.");
        } finally {
            setAiLoading(false);
        }
    };

    const handleSummarize = async () => {
        if (!form.content) {
            setError("Please add content first.");
            return;
        }
        setAiLoading(true);
        setError("");
        try {
            const { data } = await API.post("/ai/summary", { content: form.content });
            setForm({ ...form, summary: data.summary });
        } catch (err) {
            setError("Failed to generate summary.");
        } finally {
            setAiLoading(false);
        }
    };

    const handleSubmit = async () => {
        if (!form.title || !form.content) {
            setError("Title and Content are required.");
            return;
        }
        setLoading(true);
        setError("");
        try {
            await API.put(`/articles/${id}`, form);
            navigate("/dashboard");
        } catch (err) {
            const msg = err.response?.data?.errors
                ? err.response.data.errors.map(e => e.msg).join(", ")
                : (err.response?.data?.message || "Failed to update article.");
            setError(msg);
        } finally {
            setLoading(false);
        }
    };

    if (fetching) return <LoadingSpinner />;

    return (
        <div className="form-page">
            <div className="form-container">
                <h2>Edit Article</h2>
                {error && <div className="error-message">{error}</div>}
                <div style={{ display: "flex", flexDirection: "column", gap: 15 }}>
                    <input
                        name="title"
                        className="form-input"
                        placeholder="Title *"
                        value={form.title}
                        onChange={handleChange}
                    />
                    <div style={{ position: "relative" }}>
                        <input
                            name="summary"
                            className="form-input"
                            placeholder="Summary (click 'AI Summarize' to generate)"
                            value={form.summary}
                            onChange={handleChange}
                        />
                        <button
                            type="button"
                            className="ai-btn small"
                            onClick={handleSummarize}
                            disabled={aiLoading}
                        >
                            AI Summarize
                        </button>
                    </div>
                    <input
                        name="category"
                        className="form-input"
                        placeholder="Category"
                        value={form.category}
                        onChange={handleChange}
                    />
                    <div style={{ position: "relative" }}>
                        <textarea
                            name="content"
                            className="form-input"
                            placeholder="Content *"
                            value={form.content}
                            onChange={handleChange}
                            rows={10}
                        />
                        <button
                            type="button"
                            className="ai-btn small"
                            onClick={handleImprove}
                            disabled={aiLoading}
                        >
                            AI Improve Content
                        </button>
                    </div>

                    {aiLoading && <LoadingSpinner />}

                    <div style={{ display: "flex", gap: 10 }}>
                        <button className="primary-btn" onClick={handleSubmit} disabled={loading || aiLoading} style={{ flex: 1 }}>
                            {loading ? "Saving..." : "Save Changes"}
                        </button>
                        <button className="primary-btn" onClick={() => navigate("/dashboard")} style={{ flex: 1, backgroundColor: "#ccc" }}>
                            Cancel
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
