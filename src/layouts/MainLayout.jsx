import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Course from "../context/Course";
import { useLocalStorage } from "../hooks";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import lessons from "../data/courseData";
export default function MainLayout() {
  const [done, save] = useLocalStorage("learnora.progress", []);
  const [dark, set] = useLocalStorage("learnora.dark", false);
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo?.(0, 0);
  }, [pathname]);
  const next = lessons.find((l) => !done.includes(l.day))?.day || 1;
  function mark(day) {
    save(done.includes(day) ? done.filter((n) => n !== day) : [...done, day]);
  }
  return (
    <Course.Provider
      value={{ done, mark, next, dark, toggle: () => set(!dark) }}
    >
      <div className={dark ? "site dark" : "site"}>
        <Navbar />
        <main>
          <Outlet />
        </main>
        <Footer />
      </div>
    </Course.Provider>
  );
}
