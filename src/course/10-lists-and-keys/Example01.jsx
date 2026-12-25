export default function Demo() {
  return (
    <ul>
      {["Mira", "Kai"].map((name) => (
        <li key={name}>{name}</li>
      ))}
    </ul>
  );
}
