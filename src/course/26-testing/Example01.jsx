export function sum(a, b) {
  return a + b;
}
export default function Demo() {
  return <p>{sum(2, 3) === 5 ? "Pass" : "Fail"}</p>;
}
