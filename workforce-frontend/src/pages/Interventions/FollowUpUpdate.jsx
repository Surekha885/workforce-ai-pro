import React, { useState } from "react";
import { updateFollowUp } from "../../api/interventions";

const FollowUpUpdate = () => {
  const [id, setId] = useState("");
  const [status, setStatus] = useState("");
  const [notes, setNotes] = useState("");

  const handleUpdate = async () => {
    try {
      await updateFollowUp(id, { status, notes });
      alert("Follow-up updated successfully!");
    } catch (error) {
      console.error(error);
      alert("Error updating follow-up");
    }
  };

  return (
    <div className="p-6 bg-white rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Update Follow-Up</h2>
      <input
        type="number"
        placeholder="Intervention ID"
        value={id}
        onChange={(e) => setId(e.target.value)}
        className="border p-2 mb-2 w-full"
      />
      <input
        type="text"
        placeholder="Status"
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="border p-2 mb-2 w-full"
      />
      <textarea
        placeholder="Notes"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        className="border p-2 mb-2 w-full"
      />
      <button
        onClick={handleUpdate}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Update
      </button>
    </div>
  );
};

export default FollowUpUpdate;
