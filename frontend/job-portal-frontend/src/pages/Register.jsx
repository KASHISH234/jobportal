import { useState } from "react";
import API from "../api/axios";

export default function Register() {
  const [form, setForm] = useState({});

  const submit = async (e) => {
    e.preventDefault();
    await API.post("/auth/register", form);
    window.location.href = "/login";
  };

  return (
    <form onSubmit={submit} className="max-w-sm mx-auto mt-20">
      <input className="border p-2 w-full mb-3" placeholder="Name" onChange={e => setForm({ ...form, name: e.target.value })} />
      <input className="border p-2 w-full mb-3" placeholder="Email" onChange={e => setForm({ ...form, email: e.target.value })} />
      <input className="border p-2 w-full mb-3" type="password" placeholder="Password" onChange={e => setForm({ ...form, password: e.target.value })} />
      <button className="bg-blue-600 text-white w-full py-2">Register</button>
    </form>
  );
}
