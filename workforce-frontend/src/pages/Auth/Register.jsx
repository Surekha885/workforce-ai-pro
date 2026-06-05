import React, { useState } from "react";
import { registerUser } from "../../api/auth";

const Register = () => {
  const [form, setForm] = useState({ username: "", email: "", password: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await registerUser(form);
    alert("Registered: " + JSON.stringify(res.data));
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4">Register</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="text" placeholder="Username" className="w-full border p-2"
          onChange={(e) => setForm({ ...form, username: e.target.value })}/>
        <input type="email" placeholder="Email" className="w-full border p-2"
          onChange={(e) => setForm({ ...form, email: e.target.value })}/>
        <input type="password" placeholder="Password" className="w-full border p-2"
          onChange={(e) => setForm({ ...form, password: e.target.value })}/>
        <button className="bg-green-600 text-white px-4 py-2">Register</button>
      </form>
    </div>
  );
};

export default Register;
