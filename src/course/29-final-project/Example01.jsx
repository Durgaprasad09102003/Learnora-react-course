import { useState } from "react";

export default function Demo() {
  const [cat, set] = useState("All");
  return (
    <>
      <select aria-label="Department" onChange={(e) => set(e.target.value)}>
        <option>All</option>
        <option>Books</option>
      </select>
      {cat}
    </>
  );
}
