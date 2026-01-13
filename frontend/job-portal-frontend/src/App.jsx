import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Jobs from "./pages/Jobs";
import JobDetails from "./pages/JobDetails";
import MyApplications from "./pages/MyApplications";
import EmployerJobs from "./pages/EmployerJobs";
import CreateJob from "./pages/CreateJob";
import Applicants from "./pages/Applicants";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Jobs />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/jobs/:id" element={<JobDetails />} />
        <Route path="/applications" element={<MyApplications />} />
        <Route path="/employer/jobs" element={<EmployerJobs />} />
        <Route path="/employer/create-job" element={<CreateJob />} />
        <Route path="/employer/jobs/:id/applicants" element={<Applicants />} />
      </Routes>
    </BrowserRouter>
  );
}
