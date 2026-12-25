// Every query change cancels the previous timer before scheduling the next. Rapid input therefore publishes only the final value.
import { useWindowSize, useFetch } from "../../hooks/index.js";

export default function Demo() {
  const { width } = useWindowSize();
  const { data, error } = useFetch("/catalog.json");
  return (
    <p>
      {width}px • {error || data?.length || "Loading"}
    </p>
  );
}
