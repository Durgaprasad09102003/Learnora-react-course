export default function Demo() {
  const raw = JSON.stringify({ level: 3 });
  return (
    <p>
      {raw} → {JSON.parse(raw).level}
    </p>
  );
}
