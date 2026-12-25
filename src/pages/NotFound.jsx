import { Link } from "react-router-dom";
export default function NotFound() {
  return (
    <div className="wrap">
      <h1>404 · Page not found</h1>
      <Link to="/course">Return to the course</Link>
    </div>
  );
}
