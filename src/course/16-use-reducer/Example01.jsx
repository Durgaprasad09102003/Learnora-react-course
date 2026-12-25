import { useReducer } from "react";

export default function Demo() {
  const [n, add] = useReducer((n, delta) => n + delta, 0);
  return <button onClick={() => add(2)}>Add two {n}</button>;
}
