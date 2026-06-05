import React, { useState } from "react";
import { reportsApi } from "../../api";
import ExportButton from "../../components/ExportButton";

const ExportReports = () => {
  const [reportId, setReportId] = useState("");

  const handleExport = async (format) => {
    if (!reportId) return alert("Please enter a report ID");
    const res = await reportsApi.exportReport(reportId, format);
    // In real app: trigger file download here
    console.log("Exported report:", res.data);
  };

  return (
    <div className="container">
      <h2 className="text-xl font-semibold mb-4">Export Reports</h2>
      <input
        type="text"
        placeholder="Enter Report ID"
        value={reportId}
        onChange={(e) => setReportId(e.target.value)}
        className="border rounded-md px-3 py-2 mr-3"
      />
      <ExportButton onExport={() => handleExport("pdf")} label="Export PDF" />
      <ExportButton onExport={() => handleExport("excel")} label="Export Excel" />
    </div>
  );
};

export default ExportReports;
