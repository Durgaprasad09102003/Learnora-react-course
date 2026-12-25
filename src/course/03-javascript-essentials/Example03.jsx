// Use filter before map to reduce work. For an empty array supply an initial accumulator such as 0 to reduce.
import { useState } from "react";

export default function Demo() {
  const [result, set] = useState("");
  async function lookup() {
    const list = await Promise.resolve([{ id: 1, name: "Sam" }]);
    set(list.find((item) => item.id === 1)?.name);
  }
  return <button onClick={lookup}>Find member {result}</button>;
}
