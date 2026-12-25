function Metric({ value }) {
  return <strong>{value} visits </strong>;
}
export default function Demo() {
  return (
    <>
      <Metric value={10} />
      <Metric value={21} />
    </>
  );
}
