import { useState, Suspense } from "react";
import Markdown from "react-markdown";
import lessons from "../data/courseData";
import { views, sources } from "../services/files";
import LivePreview from "./LivePreview";
import Quiz from "./Quiz";
import LessonNavigation from "./LessonNavigation";
import Projects from "../pages/Projects";
import { Link } from "react-router-dom";
export default function Lesson({ day }) {
  const lesson = lessons[day - 1],
    root = "../course/" + lesson.folder + "/";
  const [tab, set] = useState("Theory");
  const files = {
    Theory: "Theory",
    Commands: "Commands",
    Assignment: "Assignment",
    Interview: "InterviewQuestions",
  };
  const Exercise = views[root + "Exercise.jsx"];
  return (
    <>
      <div className="eyebrow">
        DAY {day} / 30 · {lesson.group}
      </div>
      <h1>{lesson.title}</h1>
      <div className="tabs">
        {[
          "Theory",
          "Examples",
          "Practice",
          "Quiz",
          "Assignment",
          "Interview",
          "Commands",
        ].map((x) => (
          <button key={x} aria-pressed={tab === x} onClick={() => set(x)}>
            {x}
          </button>
        ))}
      </div>
      {files[tab] && (
        <Markdown components={{ h1: () => null }}>
          {tab === "Assignment"
            ? sources[root + "Assignment.md"].replace("# ", "## ")
            : sources[root + files[tab] + ".md"]}
        </Markdown>
      )}
      {tab === "Commands" && <Link to="/commands">Full command reference</Link>}
      {tab === "Examples" && (
        <>
          {lesson.demos.slice(0, 3).map((demo, i) => (
            <LivePreview
              key={demo.file}
              lesson={lesson}
              demo={demo}
              level={["Basic", "Intermediate", "Advanced"][i]}
            />
          ))}
          {day === 28 && <Projects />}
        </>
      )}
      {tab === "Practice" && (
        <>
          <h2>Practice lab</h2>
          <Suspense fallback="Loading…">
            <Exercise />
          </Suspense>
          <details>
            <summary>Reveal solution</summary>
            <LivePreview
              lesson={lesson}
              demo={lesson.demos[3]}
              level="Solution"
            />
          </details>
        </>
      )}
      {tab === "Quiz" && <Quiz lesson={lesson} />}
      <LessonNavigation day={day} />
    </>
  );
}
