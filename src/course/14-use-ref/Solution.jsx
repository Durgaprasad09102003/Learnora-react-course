import { useRef } from "react";

export default function Demo() {
  const ref = useRef(null);
  return (
    <>
      <input aria-label="Code" defaultValue="ABC" ref={ref} />
      <button onClick={() => ref.current.select()}>Select</button>
    </>
  );
}
