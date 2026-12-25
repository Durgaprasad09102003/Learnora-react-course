import { useContext, createContext } from "react";
const Tone = createContext("light");
export default function Demo() {
  return <b>{useContext(Tone)}</b>;
}
