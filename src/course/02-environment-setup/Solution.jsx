export default function Demo() {
  return (
    <a href={import.meta.env.BASE_URL + "catalog.json"}>Open public catalog</a>
  );
}
