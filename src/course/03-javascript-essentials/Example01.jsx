export default function Demo() {
  const user = { name: "Devi", level: 1 };
  const { name, ...details } = { ...user, level: 2 };
  return <p>{`${name} • Level ${details.level}`}</p>;
}
