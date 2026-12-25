export default function Demo() {
  return <b>{import.meta.env.PROD ? "Production" : "Development"}</b>;
}
