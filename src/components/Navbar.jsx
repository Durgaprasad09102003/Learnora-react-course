import { NavLink, Link, useLocation } from "react-router-dom";
import { useState, useContext } from "react";
import { Sun, Moon, Menu, Layers } from "lucide-react";
import Course from "../context/Course";
export default function Navbar() {
  const [open, set] = useState(false);
  const { dark, toggle } = useContext(Course);
  const { pathname } = useLocation();
  return (
    <header>
      <div className="bar">
        <Link to="/" className="logo">
          <span>
            <Layers />
          </span>
          Learnora
        </Link>
        <nav className={open ? "open" : ""}>
          {["Home", "Course", "Projects", "Commands", "Resources"].map(
            (label) => (
              <NavLink
                key={label}
                className={
                  label === "Course" && pathname.startsWith("/lesson/")
                    ? "active"
                    : undefined
                }
                to={label === "Home" ? "/" : "/" + label.toLowerCase()}
                onClick={() => set(false)}
              >
                {label}
              </NavLink>
            ),
          )}
        </nav>
        <button className="icon" aria-label="Toggle theme" onClick={toggle}>
          {dark ? <Sun /> : <Moon />}
        </button>
        <button
          className="icon mobile"
          aria-label="Navigation"
          aria-expanded={open}
          onClick={() => set(!open)}
        >
          <Menu />
        </button>
      </div>
    </header>
  );
}
