// Place a provider above the part of the tree that needs the preference. Its owner can store the value in state.
import { useState, useContext, createContext } from "react";
const Color = createContext("teal");
function Label() {
  return <strong style={{ color: useContext(Color) }}> Sample</strong>;
}
export default function Demo() {
  const [dark, set] = useState(false);
  return (
    <Color.Provider value={dark ? "tomato" : "teal"}>
      <button onClick={() => set(!dark)}>Switch</button>
      <section>
        <Label />
      </section>
    </Color.Provider>
  );
}
