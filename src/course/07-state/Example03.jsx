// Two calls with count + 1 both compute from the same snapshot. Use x => x + 1 twice to queue two steps.
import { useState } from "react";

export default function Demo() {
  const [bag, set] = useState({ items: [] });
  return (
    <button onClick={() => set((b) => ({ ...b, items: [...b.items, 5] }))}>
      Add $5 • Total ${bag.items.length * 5}
    </button>
  );
}
