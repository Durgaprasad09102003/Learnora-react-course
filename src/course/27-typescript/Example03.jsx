// Define Props with an items array and a label callback using the same T. The working List in Typed.tsx writes that shape inline.
import { List } from "./Typed.tsx";
export default function Demo() {
  return <List items={["A", "B"]} label={(x) => x.toLowerCase()} />;
}
