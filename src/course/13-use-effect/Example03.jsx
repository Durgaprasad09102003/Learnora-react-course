// React cleans up before running setup again with changed inputs. An empty dependency list still allows development replay.
import { useState, useEffect } from "react";

export default function Demo() {
  const [run, toggle] = useState(false);
  const [n, set] = useState(0);
  useEffect(() => {
    if (!run) return;
    const id = setInterval(() => set((x) => x + 1), 1000);
    return () => clearInterval(id);
  }, [run]);
  return (
    <button onClick={() => toggle(!run)}>
      {run ? "Pause" : "Start"} {n}s
    </button>
  );
}
