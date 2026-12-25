export default function Demo() {
  return (
    <code>
      {new URL(import.meta.env.BASE_URL + "catalog.json", location.origin).href}
    </code>
  );
}
