import React, { useState } from "react";
import { createIntervention } from "../../api/interventions";

const CreateIntervention = () => {
  const [employeeId, setEmployeeId] = useState("");
  const [recommendation, setRecommendation] = useState("");

  const handleCreate = async () => {
    try {
      await createIntervention({ employee_id: employeeId, recommendation });
      alert("Intervention created successfully!");
    } catch (error) {
      console.error(error);
      alert("Error creating intervention");
    }
  };

  return (
    <div className="p-6 bg-white rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Create Intervention</h2>
      <input
        type="number"
        placeholder="Employee ID"
        value={employeeId}
        onChange={(e) => setEmployeeId(e.target.value)}
        className="border p-2 mb-2 w-full"
      />
      <textarea
        placeholder="Recommendation"
        value={recommendation}
        onChange={(e) => setRecommendation(e.target.value)}
        className="border p-2 mb-2 w-full"
      />
      <button
        onClick={handleCreate}
        className="bg-green-600 text-white px-4 py-2 rounded"
      >
        Create
      </button>
    </div>
  );
};

export default CreateIntervention;
