import "./styles.css";
import { useState } from "react";
import { useLocalStorage } from "../../../hooks";
function Controls() {
  const [items, set] = useLocalStorage("project.todo", []);
  const [text, write] = useState("");
  const [id, edit] = useState(null);
  function clear() {
    edit(null);
    write("");
  }
  function save(e) {
    e.preventDefault();
    if (!text.trim()) return;
    set(
      id
        ? items.map((r) => (r.id === id ? { ...r, text } : r))
        : [...items, { id: crypto.randomUUID(), text, done: false }],
    );
    clear();
  }
  return (
    <>
      <form onSubmit={save}>
        <textarea
          aria-label="New entry"
          value={text}
          onChange={(e) => write(e.target.value)}
        />
        <button disabled={!text.trim()}>{id ? "Save" : "Add"}</button>
        <button type="button" onClick={clear}>
          Cancel
        </button>
      </form>
      {!items.length && "Nothing saved"}
      {items.map((r) => (
        <div key={r.id}>
          <input
            aria-label="Complete"
            type="checkbox"
            checked={r.done}
            onChange={() =>
              set(
                items.map((x) => (x.id === r.id ? { ...x, done: !x.done } : x)),
              )
            }
          />{" "}
          <span
            style={{
              whiteSpace: "pre-wrap",
              textDecoration: r.done ? "line-through" : "none",
            }}
          >
            {r.text}
          </span>
          <button
            onClick={() => {
              edit(r.id);
              write(r.text);
            }}
          >
            Edit
          </button>
          <button
            onClick={() => {
              set(items.filter((x) => x.id !== r.id));
              if (id === r.id) clear();
            }}
          >
            Delete
          </button>
        </div>
      ))}
    </>
  );
}
export default function App() {
  return (
    <section className="mini-todo">
      <Controls />
    </section>
  );
}
