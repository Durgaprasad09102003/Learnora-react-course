import { Routes, Route, useParams } from "react-router-dom";
import { lazy, Suspense } from "react";
import MainLayout from "./layouts/MainLayout";
import CourseLayout from "./layouts/CourseLayout";
import CourseDashboard from "./pages/CourseDashboard";
import Home from "./pages/Home";
const Projects = lazy(() => import("./pages/Projects"));
const Resources = lazy(() => import("./pages/Resources"));
import NotFound from "./pages/NotFound";
const chapters = Object.values(import.meta.glob("./course/*/index.jsx")).map(
  (loader) => lazy(loader),
);
function Chapter() {
  const { day } = useParams();
  const View = chapters[Number(day) - 1];
  return View ? (
    <Suspense fallback="Opening lesson…">
      <View />
    </Suspense>
  ) : (
    <NotFound />
  );
}
export default function App() {
  return (
    <Suspense fallback="Opening?">
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route element={<CourseLayout />}>
            <Route path="course" element={<CourseDashboard />} />
            <Route path="lesson/:day/*" element={<Chapter />} />
          </Route>
          <Route path="projects" element={<Projects />} />
          <Route path="commands" element={<Resources commands />} />
          <Route path="resources" element={<Resources />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
