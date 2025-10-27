import Navbar from "../components/Navbar";
import TicketImg from "../assets/ticket-img.png";

export default function Landing() {
  return (
    <>
      <Navbar />
      <header className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Handle Support Tickets Like a Pro 🎟️</h1>
            <p>
              Streamline your workflow with a clean, simple interface to create,
              track, and resolve tickets efficiently.
            </p>
            <div className="hero-buttons">
              <a className="btn" href="/auth/login">
                Get Started
              </a>
              <a className="btn ghost" href="/auth/signup">
                Create Account
              </a>
            </div>
          </div>

          <div className="hero-illustration">
            <img
              src={TicketImg}
              alt="Ticket App Illustration"
              className="hero-img"
            />
          </div>
        </div>
      </header>

      <main className="features-section">
        <h2 className="features-title">Why Choose TicketApp?</h2>
        <section className="features-grid">
          <div className="feature-card">
            <h3>⚡ Fast & Responsive</h3>
            <p>
              Built with modern tech to ensure smooth performance on all
              devices.
            </p>
          </div>
          <div className="feature-card">
            <h3>🧭 Clear Workflow</h3>
            <p>
              Manage and track all support tickets in one intuitive dashboard.
            </p>
          </div>
          <div className="feature-card">
            <h3>🎨 Beautifully Designed</h3>
            <p>Consistent, minimal, and elegant design across every page.</p>
          </div>
        </section>
      </main>

      <footer className="landing-footer">
        © {new Date().getFullYear()} TicketApp. All rights reserved.
      </footer>
    </>
  );
}
