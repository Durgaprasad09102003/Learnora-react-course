import { useLocalStorage } from "../../hooks/index.js";

export default function Demo() {
  const [value, set] = useLocalStorage("demo.draft", "");
  return (
    <>
      <input
        aria-label="Draft"
        value={value}
        onChange={(e) => set(e.target.value)}
      />
      <button onClick={() => set("")}>Clear</button>
    </>
  );
}
