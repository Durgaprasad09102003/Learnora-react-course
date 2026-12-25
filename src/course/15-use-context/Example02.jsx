import { useContext, createContext } from "react";
const Tone = createContext("light");
function Child() {
  return <b>{useContext(Tone)}</b>;
}
export default function Demo() {
  return (
    <Tone.Provider value="dark">
      <Child />
    </Tone.Provider>
  );
}
