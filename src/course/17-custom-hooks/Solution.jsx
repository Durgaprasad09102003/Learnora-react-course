import { useCounter } from "../../hooks/index.js";

export default function Demo() {
  const [a, first] = useCounter();
  const [b, second] = useCounter();
  return (
    <>
      <button onClick={first}>{a}</button>
      <button onClick={second}>{b}</button>
    </>
  );
}
