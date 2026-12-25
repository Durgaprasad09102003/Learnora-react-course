import { useReducer } from "react";

export default function Demo() {
  const [items, send] = useReducer((s, label) => [...s, label], []);
  return (
    <button onClick={() => send("Guest " + (items.length + 1))}>
      Join {items.join(", ")}
    </button>
  );
}
