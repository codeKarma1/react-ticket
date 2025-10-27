import { useState } from "react";
import { signup } from "../app/auth";
import { useNavigate, Link } from "react-router-dom";

export default function Signup() {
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
      signup(email, password);
      nav("/dashboard");
    } catch (ex) {
      setErr(ex.message || "Signup failed.");
    }
  }

  return (
    <div className="center-page">
      <div className="center-card">
        <h1 className="brand">
          Ticket<span>App</span>
        </h1>
        <h2 className="title">Create Account</h2>
        <p className="subtitle">Join TicketApp today 🎟️</p>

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
            Sign Up
          </button>
        </form>

        <p className="footnote">
          Already have an account? <Link to="/auth/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
