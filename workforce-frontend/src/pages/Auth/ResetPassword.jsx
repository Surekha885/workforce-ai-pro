import React, { useState } from "react";
import { resetPassword } from "../../api/auth";

const ResetPassword = () => {
  const [form, setForm] = useState({ token: "", new_password: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await resetPassword(form);
    alert("Password reset: " + JSON.stringify(res.data));
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4">Reset Password</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="text" placeholder="Token" className="w-full border p-2"
          onChange={(e) => setForm({ ...form, token: e.target.value })}/>
        <input type="password" placeholder="New Password" className="w-full border p-2"
          onChange={(e) => setForm({ ...form, new_password: e.target.value })}/>
        <button className="bg-red-600 text-white px-4 py-2">Reset</button>
      </form>
    </div>
  );
};

export default ResetPassword;
