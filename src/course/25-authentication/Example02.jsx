import { useState } from "react";

export default function Demo() {
  const [editor, set] = useState(false);
  return (
    <>
      <button onClick={() => set(!editor)}>Demo switch role</button>
      {editor ? "Editor tools" : "Read only"}
    </>
  );
}
