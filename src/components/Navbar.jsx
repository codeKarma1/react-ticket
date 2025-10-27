import { Link, useNavigate } from "react-router-dom";
import { logout, isAuthed } from "../app/auth";

export default function Navbar() {
  const nav = useNavigate();
  const authed = isAuthed();

  function handleLogout() {
    logout();
    nav("/auth/login");
  }

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          Ticket<span>App</span>
        </Link>

        <ul className="nav-links">
          {authed && (
            <>
              <li>
                <Link to="/dashboard">Dashboard</Link>
              </li>
              <li>
                <Link to="/tickets">Tickets</Link>
              </li>
              <li>
                <button onClick={handleLogout} className="btn logout-btn">
                  Logout
                </button>
              </li>
            </>
          )}
          {!authed && (
            <>
              <li>
                <Link to="/auth/login" className="btn ghost">
                  Login
                </Link>
              </li>
              <li>
                <Link to="/auth/signup" className="btn">
                  Sign Up
                </Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
}
