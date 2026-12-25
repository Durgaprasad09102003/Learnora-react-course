import { useState } from "react";
import { Outlet } from "react-router-dom";
import { PanelLeft } from "lucide-react";
import Sidebar from "../components/Sidebar";
export default function CourseLayout() {
  const [visible, set] = useState(() => window.innerWidth > 850);
  return (
    <div className="wrap">
      <button aria-expanded={visible} onClick={() => set(!visible)}>
        <PanelLeft /> Lessons
      </button>
      <div className="columns">
        {visible && (
          <Sidebar
            close={() => {
              if (window.innerWidth <= 850) set(false);
            }}
          />
        )}
        <div className="content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
