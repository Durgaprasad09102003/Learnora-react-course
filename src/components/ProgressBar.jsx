import Course from "../context/Course";
import { useContext } from "react";
export default function ProgressBar() {
  const { done } = useContext(Course);
  return (
    <div className="progress">
      <div className="between">
        <strong>Your progress</strong>
        <b className="accent">{Math.round((done.length / 30) * 100)}%</b>
      </div>
      <progress value={done.length} max="30" aria-label="Lesson progress" />
      <small>{done.length} of 30 lessons completed</small>
    </div>
  );
}
