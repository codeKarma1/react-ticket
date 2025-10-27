import Navbar from "../components/Navbar";
import ProtectedRoute from "../components/ProtectedRoute";
import { stats } from "../app/ticketes";

export default function Dashboard() {
  const s = stats();

  return (
    <ProtectedRoute>
      <div className="dashboard-layout">
        <Navbar />

        <main className="dashboard-main">
          <h2 className="dashboard-title">Dashboard Overview</h2>

          <section className="stats-grid">
            <div className="stat-card">
              <h3>Total Tickets</h3>
              <p className="stat-value">{s.total}</p>
              <button className="view-btn">View All</button>
            </div>

            <div className="stat-card open">
              <h3>Open</h3>
              <p className="stat-value">{s.open}</p>
              <button className="view-btn">Manage</button>
            </div>

            <div className="stat-card progress">
              <h3>In Progress</h3>
              <p className="stat-value">{s.in_progress}</p>
              <button className="view-btn">Track</button>
            </div>

            <div className="stat-card closed">
              <h3>Closed</h3>
              <p className="stat-value">{s.closed}</p>
              <button className="view-btn">Review</button>
            </div>
          </section>
        </main>

        <footer className="dashboard-footer">
          © {new Date().getFullYear()} TicketApp
        </footer>
      </div>
    </ProtectedRoute>
  );
}
