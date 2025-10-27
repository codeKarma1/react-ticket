const KEY = "ticketapp_session";

export function getSession() {
  try {
    return JSON.parse(localStorage.getItem(KEY));
  } catch {
    return null;
  }
}

export function isAuthed() {
  return !!getSession();
}

export function login(email, password) {
  if (!email || !password) throw new Error("Invalid credentials.");
  const token = crypto.randomUUID?.() || String(Date.now());
  const session = { token, email, ts: Date.now() };
  localStorage.setItem(KEY, JSON.stringify(session));
  return session;
}

export function signup(email, password) {
  if (!email || password?.length < 6)
    throw new Error("Use a stronger password (min 6).");
  return login(email, password);
}

export function logout() {
  localStorage.removeItem(KEY);
}
