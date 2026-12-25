export default function Demo() {
  const lines = [
    { price: 15, n: 2 },
    { price: 10, n: 1 },
  ];
  return <b>Total ${lines.reduce((sum, x) => sum + x.price * x.n, 0)}</b>;
}
