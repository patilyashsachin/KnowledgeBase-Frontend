import { useState } from "react";
import API from "../api/api";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Signup() {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const submit = async () => {
        setError("");
        setLoading(true);
        try {
            const { data } = await API.post("/auth/signup", { username, email, password });
            login(data);
            navigate("/");
        } catch (err) {
            const msg = err.response?.data?.errors
                ? err.response.data.errors.map(e => e.msg).join(", ")
                : (err.response?.data?.message || "Signup failed. Please try again.");
            setError(msg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="form-page">
            <div className="form-container">
                <h2>Sign Up</h2>
                {error && <div className="error-message">{error}</div>}
                <div style={{ display: "flex", flexDirection: "column", gap: 15 }}>
                    <input
                        className="form-input"
                        placeholder="Username"
                        value={username}
                        onChange={e => setUsername(e.target.value)}
                    />
                    <input
                        className="form-input"
                        placeholder="Email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                    />
                    <input
                        className="form-input"
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                    />
                    <button className="primary-btn" onClick={submit} disabled={loading}>
                        {loading ? "Creating account..." : "Sign Up"}
                    </button>
                    <p style={{ textAlign: "center", marginTop: 10 }}>
                        Already have an account? <Link to="/login" className="link">Login</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
