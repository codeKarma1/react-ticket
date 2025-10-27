import { nanoid } from "nanoid";
const STORE = "ticketapp_data";

function load() {
  try {
    return JSON.parse(localStorage.getItem(STORE)) || { tickets: [] };
  } catch {
    return { tickets: [] };
  }
}
function save(data) {
  localStorage.setItem(STORE, JSON.stringify(data));
}

export function listTickets() {
  return load().tickets;
}
export function createTicket({ title, status, description = "" }) {
  if (!title) throw new Error("Title is required.");
  if (!["open", "in_progress", "closed"].includes(status))
    throw new Error("Status must be open, in_progress, or closed.");
  const t = { id: nanoid(), title, status, description, createdAt: Date.now() };
  const data = load();
  data.tickets.unshift(t);
  save(data);
  return t;
}
export function updateTicket(id, patch) {
  const data = load();
  const idx = data.tickets.findIndex((t) => t.id === id);
  if (idx < 0) throw new Error("Ticket not found.");
  const next = { ...data.tickets[idx], ...patch };
  if (!next.title) throw new Error("Title is required.");
  if (!["open", "in_progress", "closed"].includes(next.status))
    throw new Error("Status must be open, in_progress, or closed.");
  data.tickets[idx] = next;
  save(data);
  return next;
}
export function deleteTicket(id) {
  const data = load();
  const before = data.tickets.length;
  data.tickets = data.tickets.filter((t) => t.id !== id);
  save(data);
  if (data.tickets.length === before) throw new Error("Ticket not found.");
}
export function stats() {
  const arr = listTickets();
  return {
    total: arr.length,
    open: arr.filter((t) => t.status === "open").length,
    in_progress: arr.filter((t) => t.status === "in_progress").length,
    closed: arr.filter((t) => t.status === "closed").length,
  };
}
