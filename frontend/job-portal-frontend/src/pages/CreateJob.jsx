import { useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";

export default function CreateJob() {
  const [form, setForm] = useState({});

  const submit = async (e) => {
    e.preventDefault();
    await API.post("/jobs", form);
    alert("Job created");
    window.location.href = "/employer/jobs";
  };

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="card">
          <h2>Create Job</h2>
          <input placeholder="Title" onChange={e => setForm({ ...form, title: e.target.value })} />
          <textarea placeholder="Description" onChange={e => setForm({ ...form, description: e.target.value })} />
          <textarea placeholder="Requirements" onChange={e => setForm({ ...form, requirements: e.target.value })} />
          <select onChange={e => setForm({ ...form, type: e.target.value })}>
            <option>Select Type</option>
            <option>Full-Time</option>
            <option>Part-Time</option>
            <option>Remote</option>
          </select>
          <button onClick={submit}>Create</button>
        </div>
      </div>
    </>
  );
}
