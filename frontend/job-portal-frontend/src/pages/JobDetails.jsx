import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";

export default function JobDetails() {
  const { id } = useParams();
  const [job, setJob] = useState(null);

  useEffect(() => {
    API.get(`/jobs/${id}`).then(res => setJob(res.data));
  }, [id]);

  const apply = async () => {
    await API.post(`/applications/${id}`);
    alert("Applied successfully");
  };

  if (!job) return null;

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="card">
          <h2>{job.title}</h2>
          <p>{job.description}</p>
          <p><b>Requirements:</b> {job.requirements}</p>
          <button onClick={apply}>Apply</button>
        </div>
      </div>
    </>
  );
}
