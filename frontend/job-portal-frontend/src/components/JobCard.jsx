import { Link } from "react-router-dom";

export default function JobCard({ job }) {
  return (
    <div className="card">
      <h3>{job.title}</h3>
      <p>{job.location}</p>
      <Link to={`/jobs/${job._id}`}>View Details</Link>
    </div>
  );
}
