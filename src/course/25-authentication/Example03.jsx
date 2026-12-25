// Logout clears the value so the protected view unmounts. Refreshing this lesson loses the demo session.
import { Routes, Route, Outlet } from "react-router-dom";
import { useState, useContext, createContext } from "react";
const Session = createContext(null);
function Guard() {
  const name = useContext(Session);
  return name ? <Outlet /> : <p>Sign in to view profile</p>;
}
export default function Demo() {
  const [name, set] = useState("");
  return (
    <Session.Provider value={name}>
      <p>Simulation only • no security</p>
      {name ? (
        <button onClick={() => set("")}>Logout</button>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            set(e.target.elements.namedItem("alias").value.trim());
          }}
        >
          <input required aria-label="Alias" name="alias" />
          <button>Login</button>
        </form>
      )}
      <Routes>
        <Route element={<Guard />}>
          <Route path="*" element={<b>Welcome {name}</b>} />
        </Route>
      </Routes>
    </Session.Provider>
  );
}
