import { useParams } from "react-router-dom";

export default function Demo() {
  const { day } = useParams();
  return <p>Lesson {day}</p>;
}
