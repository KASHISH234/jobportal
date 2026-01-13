import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="navbar">
      <h2>JobPortal</h2>
      <div>
        <Link to="/">Jobs</Link>
        <Link to="/applications">Applications</Link>
        <Link to="/employer/jobs">Employer</Link>
        <Link to="/login">Login</Link>
      </div>
    </div>
  );
}
