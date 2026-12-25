export default function Demo() {
  const price = 120;
  return (
    <>
      <b>Total</b>{" "}
      <span style={{ fontWeight: 700 }}>{(price * 1.18).toFixed(2)}</span>
    </>
  );
}
