import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";

export default function MyApplications() {
  const [apps, setApps] = useState([]);

  useEffect(() => {
    API.get("/applications/my").then(res => setApps(res.data));
  }, []);

  return (
    <>
      <Navbar />
      <div className="container">
        {apps.map(app => (
          <div key={app._id} className="card">
            <h4>{app.job.title}</h4>
            <p>Status: {app.status}</p>
          </div>
        ))}
      </div>
    </>
  );
}
