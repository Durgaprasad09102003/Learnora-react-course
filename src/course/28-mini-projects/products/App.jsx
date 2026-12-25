import "./styles.css";
import { useState } from "react";
import { useFetch } from "../../../hooks";
function Controls() {
  const { data, error } = useFetch("/catalog.json");
  const [q, set] = useState("");
  if (!data) return error || "Loading";
  const rows = data.filter((p) =>
    p.name.toLowerCase().includes(q.trim().toLowerCase()),
  );
  return (
    <>
      <input
        aria-label="Search"
        placeholder="Find products"
        onChange={(e) => set(e.target.value)}
      />
      {rows.length
        ? rows.map((p) => (
            <p key={p.id}>
              {p.name} • ${p.price}
            </p>
          ))
        : "No matches"}
    </>
  );
}
export default function App() {
  return (
    <section className="mini-products">
      <Controls />
    </section>
  );
}
