import React, { useEffect, useState } from "react";
import { reportsApi } from "../../api";
import TableAdvanced from "../../components/TableAdvanced";
import LoadingState from "../../components/LoadingState";
import EmptyState from "../../components/EmptyState";

const AttendanceReports = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    reportsApi.getReports().then((res) => {
      setReports(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState message="Loading attendance reports..." />;
  if (reports.length === 0) return <EmptyState message="No attendance records available." />;

  return (
    <div className="container">
      <h2 className="text-xl font-semibold mb-4">Attendance Reports</h2>
      <TableAdvanced columns={["employeeId", "name", "date", "status"]} data={reports} />
    </div>
  );
};

export default AttendanceReports;
