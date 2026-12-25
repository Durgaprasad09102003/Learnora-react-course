import { useState } from "react";

export default function Demo() {
  const [ids, set] = useState([1, 2, 3]);
  return ids.length
    ? ids.map((id) => (
        <button key={id} onClick={() => set(ids.filter((x) => x !== id))}>
          Remove {id}
        </button>
      ))
    : "Empty";
}
