import { Link } from "react-router-dom";
import { useContext } from "react";
import {
  ArrowRight,
  BookOpen,
  Clock3,
  Boxes,
  Code2,
  Layers3,
  Workflow,
  Rocket,
  MousePointer2,
  Atom,
} from "lucide-react";
import Course from "../context/Course";
import lessons from "../data/courseData";
import ProgressBar from "../components/ProgressBar";
export default function Home() {
  const { next, done } = useContext(Course);
  return (
    <div className="wrap">
      <section className="hero">
        <div>
          <div className="eyebrow">
            <span />
            30-DAY LEARNING PATH
          </div>
          <h1>
            React.js
            <br />
            <em>Masterclass</em>
          </h1>
          <p>
            From your first component to a complete storefront. Learn React by
            building something every day.
          </p>
          <div className="actions">
            <Link className="primary" to={"/lesson/" + next}>
              {done.length ? "Resume course" : "Start learning"} <ArrowRight />
            </Link>
            <Link className="secondary" to="/course">
              View syllabus
            </Link>
          </div>
        </div>
        <div className="art" aria-hidden="true">
          <div className="orbit" />
          <div className="window">
            <div className="dots">
              ● ● ● <span>App.jsx</span>
            </div>
            <pre>
              <i>function</i> <b>App</b>() {"{"}
              {"\n"} <i>return</i> ({"\n"} <strong>&lt;Welcome</strong>
              {"\n"} name=<u>"Learnora"</u>
              {"\n"} <strong>/&gt;</strong>
              {"\n"} ){"\n"}
              {"}"}
            </pre>
          </div>
          <Atom className="atom" />
          <MousePointer2 className="pointer" />
          <span className="tag">&lt;/&gt;</span>
        </div>
      </section>
      <div className="stats">
        {[
          [BookOpen, "30 lessons"],
          [Clock3, "60 hours"],
          [Boxes, "10 mini projects"],
          [Rocket, "1 capstone"],
        ].map(([Icon, text]) => (
          <div key={text}>
            <Icon />
            {text}
          </div>
        ))}
      </div>
      <section className="path">
        <div className="between">
          <h2>Course roadmap</h2>
          <Link to="/course">
            All lessons <ArrowRight />
          </Link>
        </div>
        <div className="modules">
          {[0, 10, 20, 27].map((start, i) => {
            const Icon = [Code2, Layers3, Workflow, Rocket][i];
            const end = [10, 20, 27, 30][i];
            return (
              <Link
                key={start}
                className="card module"
                style={{ "--tone": "var(--m" + i + ")" }}
                to={"/lesson/" + (start + 1)}
              >
                <div className="between">
                  <Icon />
                  <small>
                    Days {start + 1}–{end}
                  </small>
                </div>
                <h3>{lessons[start].group}</h3>
                <small>
                  {lessons
                    .slice(start, start + 3)
                    .map((l) => l.title)
                    .join(" · ")}
                </small>
              </Link>
            );
          })}
        </div>
      </section>
      <ProgressBar />
    </div>
  );
}
