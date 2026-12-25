import "./styles.css";
import { useState, useEffect } from "react";

function Controls() {
  const [date, set] = useState(() => new Date());
  const [utc, toggle] = useState(false);
  useEffect(() => {
    const id = setInterval(() => set(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <>
      <strong>
        {date.toLocaleTimeString(undefined, utc ? { timeZone: "UTC" } : {})}
      </strong>
      <button onClick={() => toggle(!utc)}>{utc ? "UTC" : "Local"}</button>
    </>
  );
}
export default function App() {
  return (
    <section className="mini-clock">
      <Controls />
    </section>
  );
}
