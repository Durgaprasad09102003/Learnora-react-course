import { useState, useEffect } from "react";

export default function Demo() {
  const [online, set] = useState(navigator.onLine);
  useEffect(() => {
    function sync() {
      set(navigator.onLine);
    }
    window.addEventListener("online", sync);
    window.addEventListener("offline", sync);
    return () => {
      window.removeEventListener("online", sync);
      window.removeEventListener("offline", sync);
    };
  }, []);
  return online ? "Online" : "Offline";
}
