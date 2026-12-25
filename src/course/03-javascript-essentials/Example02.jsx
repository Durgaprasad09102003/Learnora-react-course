export default function Demo() {
  const scores = [20, 70, 90];
  return (
    <p>{scores.filter((n) => n >= 50).reduce((sum, n) => sum + n, 0)} points</p>
  );
}
