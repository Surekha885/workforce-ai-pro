import React, { useEffect, useState } from "react";
import { reportsApi } from "../../api";
import TableAdvanced from "../../components/TableAdvanced";
import LoadingState from "../../components/LoadingState";
import EmptyState from "../../components/EmptyState";

const EmployeeReports = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    reportsApi.getReports().then((res) => {
      setReports(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState message="Loading employee reports..." />;
  if (reports.length === 0) return <EmptyState message="No employee reports available." />;

  return (
    <div className="container">
      <h2 className="text-xl font-semibold mb-4">Employee Reports</h2>
      <TableAdvanced columns={["employeeId", "name", "department", "status"]} data={reports} />
    </div>
  );
};

export default EmployeeReports;
