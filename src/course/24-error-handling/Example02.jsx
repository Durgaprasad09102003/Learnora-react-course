import { useFetch } from "../../hooks/index.js";

export default function Demo() {
  const { error, data } = useFetch("/unavailable.json");
  return <p role="status">{error || data?.name || "Checking"}</p>;
}
