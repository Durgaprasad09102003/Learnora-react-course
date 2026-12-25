// Catch parse errors and handle a missing key. After a change, synchronize the new value with storage in an effect.
import { useLocalStorage } from "../../hooks/index.js";

export default function Demo() {
  const [text, set] = useLocalStorage("demo.note", "");
  return (
    <textarea
      aria-label="Note"
      value={text}
      onChange={(e) => set(e.target.value)}
    />
  );
}
