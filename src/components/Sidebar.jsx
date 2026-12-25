import { useState, useContext } from "react";
import { Link, useParams } from "react-router-dom";
import lessons from "../data/courseData";
import Course from "../context/Course";
import ProgressBar from "./ProgressBar";
export default function Sidebar({ close }) {
  const [q, set] = useState("");
  const { day } = useParams();
  const { done } = useContext(Course);
  const found = lessons.filter((l) =>
    [l.day, l.title, l.group, l.goal, ...l.terms.map((t) => t[0])]
      .join(" ")
      .toLowerCase()
      .includes(q.toLowerCase()),
  );
  return (
    <aside>
      <ProgressBar />
      <input
        aria-label="Search lessons"
        placeholder="Search lessons…"
        value={q}
        onChange={(e) => set(e.target.value)}
      />
      {!found.length && "No lessons found"}
      {[...new Set(found.map((l) => l.group))].map((group) => (
        <details key={group} open>
          <summary>{group}</summary>
          {found
            .filter((l) => l.group === group)
            .map((l) => (
              <Link
                key={l.day}
                to={"/lesson/" + l.day}
                onClick={close}
                className={+day === l.day ? "active" : ""}
              >
                {done.includes(l.day) ? "✓" : String(l.day).padStart(2, "0")} ·{" "}
                {l.title}
              </Link>
            ))}
        </details>
      ))}
    </aside>
  );
}
