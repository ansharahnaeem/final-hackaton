import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Mail, LockKeyhole, ArrowRight } from "lucide-react";
import { useAuth } from "../Context/AuthContext";
import "./Auth.css";

function Register() {
  const { register, loading } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "customer",
    inviteCode: ""
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const payload = { ...form };
      if (payload.role !== "admin") delete payload.inviteCode;

      const data = await register(payload);

      if (data.user.role === "admin") navigate("/admin-dashboard");
      else if (data.user.role === "provider") navigate("/provider-dashboard");
      else navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed.");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-decoration">
        <div className="auth-brand">sahulat<span>.</span></div>
        <div>
          <p className="auth-kicker">JOIN SAHULAT</p>
          <h1>Good help<br />starts here.</h1>
          <p className="auth-description">
            Create your account and make everyday tasks easier.
          </p>
        </div>
        <small>One app for everyday services.</small>
      </div>

      <div className="auth-panel">
        <form className="auth-form" onSubmit={handleSubmit}>
          <p className="auth-kicker">GET STARTED</p>
          <h2>Create account</h2>
          <p className="auth-subtitle">Fill in your details to join Sahulat.</p>

          {error && <div className="auth-error">{error}</div>}

          <label>Full name</label>
          <div className="auth-input">
            <User size={18} />
            <input
              name="name"
              placeholder="Your full name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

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
              placeholder="Minimum 6 characters"
              minLength={6}
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          <label>Account type</label>
          <select className="auth-select" name="role" value={form.role} onChange={handleChange}>
            <option value="customer">Customer</option>
            <option value="provider">Service Provider</option>
            <option value="admin">Admin</option>
          </select>

          {form.role === "admin" && (
            <>
              <label>Admin invite code</label>
              <input
                className="auth-plain-input"
                name="inviteCode"
                placeholder="Enter admin invite code"
                value={form.inviteCode}
                onChange={handleChange}
                required
              />
            </>
          )}

          <button className="auth-submit" disabled={loading}>
            {loading ? "Creating account..." : "Create account"}
            <ArrowRight size={18} />
          </button>

          <p className="auth-switch">
            Already registered? <Link to="/login">Sign in</Link>
          </p>
          <Link to="/" className="back-home">← Back to home</Link>
        </form>
      </div>
    </div>
  );
}

export default Register;