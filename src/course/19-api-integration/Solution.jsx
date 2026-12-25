import { useFetch } from "../../hooks/index.js";

export default function Demo() {
  const { data, error } = useFetch("/missing.json");
  return <p>{error || data?.title || "Loading"}</p>;
}
