import { useState } from "react";
import { login } from "../app/auth";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const nav = useNavigate();

  function onSubmit(e) {
    e.preventDefault();
    setErr("");
    try {
      if (!email.match(/^[^@\s]+@[^@\s]+\.[^@\s]+$/))
        throw new Error("Enter a valid email.");
      if (password.length < 6)
        throw new Error("Password must be at least 6 chars.");
      login(email, password);
      nav("/dashboard");
    } catch (ex) {
      setErr(ex.message || "Login failed.");
    }
  }
  return (
    <div className="center-page">
      <div className="center-card">
        <h1 className="brand">
          Ticket<span>App</span>
        </h1>
        <h2 className="title">Welcome Back 👋</h2>
        <p className="subtitle">Login to access your dashboard</p>

        {err && <div className="error-box">{err}</div>}

        <form onSubmit={onSubmit} className="center-form">
          <label>Email</label>
          <input
            type="email"
            placeholder="example@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="center-btn">
            LogIn
          </button>
        </form>

        <p className="footnote">
          Don’t have an account? <Link to="/auth/signup">Sign up</Link>
        </p>
      </div>
    </div>
  );
}
