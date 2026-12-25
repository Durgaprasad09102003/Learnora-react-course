import { Link } from "react-router-dom";
import { ChevronRight, CheckCircle2 } from "lucide-react";
import { useContext } from "react";
import Course from "../context/Course";
export default function LessonCard({ lesson: l }) {
  const { done } = useContext(Course);
  return (
    <Link className="row" to={"/lesson/" + l.day}>
      <b>{String(l.day).padStart(2, "0")}</b>
      <div>
        <strong>{l.title}</strong>
        <small>{l.goal}</small>
      </div>
      {done.includes(l.day) ? (
        <CheckCircle2 className="accent" />
      ) : (
        <ChevronRight />
      )}
    </Link>
  );
}
