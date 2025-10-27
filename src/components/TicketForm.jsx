import { useState, useEffect } from "react";

const EMPTY = { title: "", status: "open", description: "" };

export default function TicketForm({ initial = EMPTY, onSave }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  useEffect(() => {
    setForm(initial || EMPTY);
  }, [initial]);

  function validate(f = form) {
    const e = {};
    if (!f.title.trim()) e.title = "Title is required.";
    if (!["open", "in_progress", "closed"].includes(f.status))
      e.status = "Status must be open, in_progress, or closed.";
    if (f.description && f.description.length > 2000)
      e.description = "Description too long.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function submit(e) {
    e.preventDefault();
    if (!validate()) return;
    onSave(form);
  }

  return (
    <form onSubmit={submit} className="grid" style={{ gap: 12 }}>
      <label>
        Title
        <input
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        {errors.title && (
          <div
            className="tag"
            style={{ background: "#fee2e2", color: "#991b1b" }}
          >
            {errors.title}
          </div>
        )}
      </label>
      <label>
        Status
        <select
          value={form.status}
          onChange={(e) => setForm({ ...form, status: e.target.value })}
        >
          <option value="open">open</option>
          <option value="in_progress">in_progress</option>
          <option value="closed">closed</option>
        </select>
        {errors.status && (
          <div
            className="tag"
            style={{ background: "#fee2e2", color: "#991b1b" }}
          >
            {errors.status}
          </div>
        )}
      </label>
      <label>
        Description (optional)
        <textarea
          rows="4"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        {errors.description && (
          <div
            className="tag"
            style={{ background: "#fee2e2", color: "#991b1b" }}
          >
            {errors.description}
          </div>
        )}
      </label>
      <button className="btn" type="submit">
        Save
      </button>
    </form>
  );
}
