import { useFetch } from "../../hooks/index.js";

export default function Demo() {
  const { data, error } = useFetch("/catalog.json");
  return <p>{error || data?.[0]?.name || "Loading"}</p>;
}
