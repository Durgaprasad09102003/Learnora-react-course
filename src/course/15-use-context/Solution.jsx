import { useContext, createContext } from "react";
const Lang = createContext("EN");
function Tag() {
  return <b>{useContext(Lang)} </b>;
}
export default function Demo() {
  return (
    <>
      <Tag />
      <Lang.Provider value="FR">
        <Tag />
      </Lang.Provider>
    </>
  );
}
