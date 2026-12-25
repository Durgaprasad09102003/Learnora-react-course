// Act through userEvent and await the interaction. Assert on visible behavior rather than internal hook values.
import { useState } from "react";
export function Result({ request }) {
  const [msg, set] = useState("");
  return (
    <button
      onClick={async () => {
        try {
          set(await request());
        } catch {
          set("Failed");
        }
      }}
    >
      Load {msg}
    </button>
  );
}
export default function Demo() {
  return <Result request={async () => "Mock result"} />;
}
