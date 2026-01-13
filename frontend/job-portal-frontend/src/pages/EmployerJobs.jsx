import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

export default function EmployerJobs() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    API.get("/jobs/get-jobs-employer").then(res => setJobs(res.data));
  }, []);

  return (
    <>
      <Navbar />
      <div className="container">
        <Link to="/employer/create-job">
          <button>Create Job</button>
        </Link>

        {jobs.map(job => (
          <div key={job._id} className="card">
            <h3>{job.title}</h3>
            <Link to={`/employer/jobs/${job._id}/applicants`}>
              View Applicants
            </Link>
          </div>
        ))}
      </div>
    </>
  );
}
