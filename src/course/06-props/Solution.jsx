function Price({ amount, currency = "INR" }) {
  return (
    <b>
      {currency} {amount}
    </b>
  );
}
export default function Demo() {
  return <Price amount={150} />;
}
