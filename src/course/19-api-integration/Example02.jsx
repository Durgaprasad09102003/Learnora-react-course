import axios from "axios";
import { useState } from "react";

export default function Demo() {
  const [msg, set] = useState("Ready");
  async function load() {
    set("Loading");
    try {
      const { data } = await axios.get("/catalog.json", { timeout: 5000 });
      set(data.map((x) => x.name).join(", "));
    } catch {
      set("Request failed");
    }
  }
  return <button onClick={load}>{msg}</button>;
}
