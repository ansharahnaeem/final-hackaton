import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LockKeyhole, Mail, ArrowRight } from "lucide-react";
import { useAuth } from "../Context/AuthContext";
import "./Auth.css";

function Login() {
  const { login, loading } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const data = await login(form);

      if (data.user.role === "admin") navigate("/admin-dashboard");
      else if (data.user.role === "provider") navigate("/provider-dashboard");
      else navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Try again.");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-decoration">
        <div className="auth-brand">sahulat<span>.</span></div>
        <div>
          <p className="auth-kicker">WELCOME BACK</p>
          <h1>Everyday help,<br />made simple.</h1>
          <p className="auth-description">
            Your trusted services are just a few clicks away.
          </p>
        </div>
        <small>Making everyday life easier.</small>
      </div>

      <div className="auth-panel">
        <form className="auth-form" onSubmit={handleSubmit}>
          <p className="auth-kicker">YOUR ACCOUNT</p>
          <h2>Sign in</h2>
          <p className="auth-subtitle">Enter your details to continue.</p>

          {error && <div className="auth-error">{error}</div>}

          <label>Email address</label>
          <div className="auth-input">
            <Mail size={18} />
            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <label>Password</label>
          <div className="auth-input">
            <LockKeyhole size={18} />
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          <button className="auth-submit" disabled={loading}>
            {loading ? "Signing in..." : "Sign in"}
            <ArrowRight size={18} />
          </button>

          <p className="auth-switch">
            Don't have an account? <Link to="/register">Create account</Link>
          </p>
          <Link to="/" className="back-home">← Back to home</Link>
        </form>
      </div>
    </div>
  );
}

export default Login;