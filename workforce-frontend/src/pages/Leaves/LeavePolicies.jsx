import React, { useEffect, useState } from "react";
import { getLeavePolicies } from "../../api/leaves";

const LeavePolicies = () => {
  const [policies, setPolicies] = useState([]);

  useEffect(() => {
    getLeavePolicies().then((res) => setPolicies(res.data));
  }, []);

  return (
    <div className="p-8 bg-gradient-to-r from-purple-50 to-pink-100 min-h-screen">
      <h2 className="text-2xl font-bold text-purple-700 mb-6">📚 Leave Policies</h2>
      <div className="bg-white p-6 rounded-xl shadow-lg max-w-2xl mx-auto">
        <ul className="list-disc pl-6 space-y-2">
          {policies.map((p, idx) => (
            <li key={idx} className="text-gray-700">{p.policy_name}: {p.description}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default LeavePolicies;
