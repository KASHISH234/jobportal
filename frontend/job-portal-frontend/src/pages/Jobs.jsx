import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import JobCard from "../components/JobCard";

export default function Jobs() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    API.get("/jobs").then(res => setJobs(res.data));
  }, []);

  return (
    <>
      <Navbar />
      <div className="container grid">
        {jobs.map(job => <JobCard key={job._id} job={job} />)}
      </div>
    </>
  );
}
