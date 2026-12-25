function Hello({ name = "Guest" }) {
  return <p>Hello {name}</p>;
}
export default function Demo() {
  return (
    <>
      <Hello />
      <Hello name="Asha" />
    </>
  );
}
