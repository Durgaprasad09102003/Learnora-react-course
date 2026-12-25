import { useState, useTransition, Suspense, lazy } from "react";
const Panel = lazy(() => import("./Example01.jsx"));
export default function Demo() {
  const [show, set] = useState(false);
  const [pending, start] = useTransition();
  return (
    <Suspense fallback="Loading">
      <button onClick={() => start(() => set(true))}>
        Open {pending && "…"}
      </button>
      {show && <Panel />}
    </Suspense>
  );
}
