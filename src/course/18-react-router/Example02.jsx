import { useSearchParams } from "react-router-dom";

export default function Demo() {
  const [params, set] = useSearchParams();
  return (
    <button onClick={() => set({ topic: "links" })}>
      Filter {params.get("topic")}
    </button>
  );
}
