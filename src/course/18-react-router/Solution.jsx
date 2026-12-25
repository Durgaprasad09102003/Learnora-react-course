import { useNavigate } from "react-router-dom";

export default function Demo() {
  const go = useNavigate();
  return <button onClick={() => go("/course")}>Dashboard</button>;
}
