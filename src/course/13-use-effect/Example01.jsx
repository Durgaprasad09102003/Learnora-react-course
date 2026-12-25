import { useState, useEffect } from "react";

export default function Demo() {
  const [msg, set] = useState("Waiting");
  useEffect(() => {
    const id = setTimeout(() => set("Ready"), 1000);
    return () => clearTimeout(id);
  }, []);
  return <p>{msg}</p>;
}
