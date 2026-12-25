import { useRef } from "react";

export default function Demo() {
  const input = useRef(null);
  return (
    <>
      <input aria-label="Target" ref={input} />
      <button onClick={() => input.current.focus()}>Focus</button>
    </>
  );
}
