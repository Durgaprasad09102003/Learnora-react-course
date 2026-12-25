export default function Demo() {
  const rows = [{ id: 1, name: "Ravi" }];
  return rows.map((s) => <p key={s.id}>{s.name}</p>);
}
