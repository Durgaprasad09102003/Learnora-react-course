import { useLocalStorage, useDebounce } from "../../hooks/index.js";

export default function Demo() {
  const [q, set] = useLocalStorage("demo.search", "");
  const value = useDebounce(q);
  return (
    <>
      <input
        aria-label="Query"
        value={q}
        onChange={(e) => set(e.target.value)}
      />{" "}
      Looking for {value}
    </>
  );
}
