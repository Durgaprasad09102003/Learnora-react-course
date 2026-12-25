import { useCounter, useToggle } from "../../hooks/index.js";

export default function Demo() {
  const [n, add] = useCounter();
  const [show, toggle] = useToggle();
  return (
    <>
      <button onClick={add}>Add</button>
      <button onClick={toggle}>Reveal {show && n}</button>
    </>
  );
}
