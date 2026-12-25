import lessons from "../data/courseData";
import LessonCard from "../components/LessonCard";
export default function CourseDashboard() {
  return (
    <>
      <div className="eyebrow">30 DAYS · 4 MODULES</div>
      <h1>Course dashboard</h1>
      {[...new Set(lessons.map((l) => l.group))].map((group) => (
        <section key={group}>
          <h2>{group}</h2>
          {lessons
            .filter((l) => l.group === group)
            .map((l) => (
              <LessonCard key={l.day} lesson={l} />
            ))}
        </section>
      ))}
    </>
  );
}
