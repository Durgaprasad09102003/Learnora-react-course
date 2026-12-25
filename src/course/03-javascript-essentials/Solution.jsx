export default function Demo() {
  return <p>{[2, 3, 5].map((score) => score * 2).join(", ")}</p>;
}
