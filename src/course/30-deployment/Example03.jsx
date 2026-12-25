// Commit reviewed files with Git and push to GitHub. Import the repository in Vercel or Netlify, build with npm run build and select dist.
import { useFetch } from "../../hooks/index.js";

export default function Demo() {
  const { data, error } = useFetch("/catalog.json");
  return <p>{error || (Array.isArray(data) ? "Catalog OK" : "Checking")}</p>;
}
