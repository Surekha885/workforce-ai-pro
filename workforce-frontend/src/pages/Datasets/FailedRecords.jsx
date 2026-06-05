import React, { useState } from "react";
import { getFailedRecords } from "../../api/datasets";

const FailedRecords = () => {
  const [datasetId, setDatasetId] = useState("");
  const [records, setRecords] = useState([]);

  const handleFetch = async () => {
    try {
      const res = await getFailedRecords(datasetId);
      setRecords(res.data);
    } catch (error) {
      console.error(error);
      alert("Error fetching failed records");
    }
  };

  return (
    <div className="p-6 bg-white rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Failed Records</h2>
      <input
        type="number"
        placeholder="Dataset ID"
        value={datasetId}
        onChange={(e) => setDatasetId(e.target.value)}
        className="border p-2 mb-2 w-full"
      />
      <button
        onClick={handleFetch}
        className="bg-red-600 text-white px-4 py-2 rounded"
      >
        Fetch Failed Records
      </button>

      {records.length > 0 && (
        <table className="table-auto w-full mt-4">
          <thead>
            <tr>
              <th>ID</th>
              <th>Error</th>
            </tr>
          </thead>
          <tbody>
            {records.map((r, i) => (
              <tr key={i}>
                <td>{r.id}</td>
                <td>{r.error}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default FailedRecords;
