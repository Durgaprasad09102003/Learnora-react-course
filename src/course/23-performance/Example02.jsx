import { useState, useCallback, memo } from "react";
const Child = memo(function Child({ add }) {
  return <button onClick={add}>Add</button>;
});
export default function Demo() {
  const [n, set] = useState(0);
  const add = useCallback(() => set((x) => x + 1), []);
  return (
    <>
      <Child add={add} />
      {n}
    </>
  );
}
