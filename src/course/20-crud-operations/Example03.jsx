// On submit trim the name, reject duplicates except the current record and create an ID only for a new student.
import { useState } from "react";

export default function Demo() {
  const [rows, save] = useState([{ id: "1", name: "Asha", group: "A" }]);
  const [id, edit] = useState(null);
  const [name, set] = useState("");
  const [group, choose] = useState("A");
  const [q, search] = useState("");
  const [filter, limit] = useState("");
  const [error, warn] = useState("");
  function clear() {
    edit(null);
    set("");
    choose("A");
    warn("");
  }
  function submit(e) {
    e.preventDefault();
    const clean = name.trim();
    if (
      clean.length < 2 ||
      rows.some(
        (r) => r.id !== id && r.name.toLowerCase() === clean.toLowerCase(),
      )
    )
      return warn("Use a unique name of at least two characters");
    const student = { id: id ?? crypto.randomUUID(), name: clean, group };
    save(
      id ? rows.map((r) => (r.id === id ? student : r)) : [...rows, student],
    );
    clear();
  }
  const visible = rows.filter(
    (r) =>
      (!filter || r.group === filter) &&
      r.name.toLowerCase().includes(q.toLowerCase()),
  );
  return (
    <>
      <p>Local mock • resets on unmount</p>
      <form onSubmit={submit}>
        <input
          required
          aria-label="Student"
          placeholder="Name"
          value={name}
          onChange={(e) => set(e.target.value)}
        />
        <select
          aria-label="Group"
          value={group}
          onChange={(e) => choose(e.target.value)}
        >
          <option>A</option>
          <option>B</option>
        </select>
        <button>{id ? "Update" : "Add"}</button>
        <button type="button" onClick={clear}>
          Cancel
        </button>
        {error}
      </form>
      <input
        placeholder="Search students"
        aria-label="Search students"
        onChange={(e) => search(e.target.value)}
      />
      <select aria-label="Filter group" onChange={(e) => limit(e.target.value)}>
        <option value="">All</option>
        <option>A</option>
        <option>B</option>
      </select>
      {!visible.length && "No students"}
      {visible.map((r) => (
        <p key={r.id}>
          {r.name} • {r.group}{" "}
          <button
            onClick={() => {
              edit(r.id);
              set(r.name);
              choose(r.group);
            }}
          >
            Edit
          </button>
          <button
            onClick={() => {
              save(rows.filter((x) => x.id !== r.id));
              if (id === r.id) clear();
            }}
          >
            Delete
          </button>
        </p>
      ))}
    </>
  );
}
