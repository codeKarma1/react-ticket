import Navbar from "../components/Navbar";
import ProtectedRoute from "../components/ProtectedRoute";
import {
  listTickets,
  createTicket,
  updateTicket,
  deleteTicket,
} from "../app/ticketes";
import { useState } from "react";
import TicketForm from "../components/TicketForm";

export default function Tickets() {
  const [tickets, setTickets] = useState(listTickets());
  const [editing, setEditing] = useState(null);

  function refresh() {
    setTickets(listTickets());
  }

  function onCreate(data) {
    try {
      createTicket(data);
      refresh();
      setEditing(null);
    } catch (e) {
      alert(e.message);
    }
  }

  function onUpdate(id, patch) {
    try {
      updateTicket(id, patch);
      refresh();
      setEditing(null);
    } catch (e) {
      alert(e.message);
    }
  }

  function onDelete(id) {
    if (confirm("Delete this ticket?")) {
      try {
        deleteTicket(id);
        refresh();
      } catch (e) {
        alert(e.message);
      }
    }
  }

  return (
    <ProtectedRoute>
      <div className="tickets-layout">
        <Navbar />

        <main className="tickets-main">
          <h2 className="tickets-title">Manage Tickets</h2>

          <section className="ticket-create card">
            <h3>Create New Ticket</h3>
            <TicketForm onSave={onCreate} />
          </section>

          <section className="tickets-grid">
            {tickets.length === 0 ? (
              <p className="no-tickets">
                No tickets available. Create one above.
              </p>
            ) : (
              tickets.map((t) => (
                <article key={t.id} className="ticket-card">
                  <div className="ticket-header">
                    <h4>{t.title}</h4>
                    <span className={`ticket-tag ${t.status}`}>{t.status}</span>
                  </div>

                  {t.description && (
                    <p className="ticket-desc">{t.description}</p>
                  )}

                  <div className="ticket-actions">
                    <button
                      className="btn ghost"
                      onClick={() => setEditing(t.id)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn delete-btn"
                      onClick={() => onDelete(t.id)}
                    >
                      Delete
                    </button>
                  </div>

                  {editing === t.id && (
                    <div className="ticket-edit">
                      <TicketForm
                        initial={t}
                        onSave={(f) => onUpdate(t.id, f)}
                      />
                    </div>
                  )}
                </article>
              ))
            )}
          </section>
        </main>

        <footer className="dashboard-footer">
          © {new Date().getFullYear()} TicketApp
        </footer>
      </div>
    </ProtectedRoute>
  );
}
