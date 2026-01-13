import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";

export default function Applicants() {
  const { id } = useParams();
  const [apps, setApps] = useState([]);

  useEffect(() => {
    API.get(`/applications/job/${id}`).then(res => setApps(res.data));
  }, [id]);

  return (
    <>
      <Navbar />
      <div className="container">
        {apps.map(app => (
          <div key={app._id} className="card">
            <h4>{app.applicant.name}</h4>
            <p>Status: {app.status}</p>
          </div>
        ))}
      </div>
    </>
  );
}
