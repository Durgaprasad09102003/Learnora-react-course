import { useReducer } from "react";
function reduce(n, a) {
  return a.type === "reset" ? 0 : n + 1;
}
export default function Demo() {
  const [n, dispatch] = useReducer(reduce, 0);
  return (
    <>
      <button onClick={() => dispatch({ type: "add" })}>{n} hits</button>
      <button onClick={() => dispatch({ type: "reset" })}>Reset</button>
    </>
  );
}
