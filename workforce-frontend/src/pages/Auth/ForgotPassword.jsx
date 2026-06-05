import React, { useState } from "react";
import { forgotPassword } from "../../api/auth";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await forgotPassword({ email });
    alert("Reset link sent: " + JSON.stringify(res.data));
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4">Forgot Password</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="email" placeholder="Email" className="w-full border p-2"
          onChange={(e) => setEmail(e.target.value)}/>
        <button className="bg-purple-600 text-white px-4 py-2">Send Reset Link</button>
      </form>
    </div>
  );
};

export default ForgotPassword;
