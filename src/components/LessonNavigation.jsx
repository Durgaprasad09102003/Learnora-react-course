import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { useContext } from "react";
import Course from "../context/Course";
export default function LessonNavigation({ day }) {
  const { done, mark } = useContext(Course);
  return (
    <div className="between lessonNav">
      <Link to={day === 1 ? "/course" : "/lesson/" + (day - 1)}>
        ← {day === 1 ? "Course" : "Previous"}
      </Link>
      <button
        className="primary"
        aria-pressed={done.includes(day)}
        onClick={() => mark(day)}
      >
        <Check />
        {done.includes(day) ? "Completed" : "Mark as completed"}
      </button>
      <Link to={day === 30 ? "/course" : "/lesson/" + (day + 1)}>
        {day === 30 ? "Course" : "Next"} →
      </Link>
    </div>
  );
}
