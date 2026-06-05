import React, { useEffect, useState } from "react";
import { reportsApi } from "../../api";
import TableAdvanced from "../../components/TableAdvanced";
import LoadingState from "../../components/LoadingState";
import EmptyState from "../../components/EmptyState";

const AttritionReports = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    reportsApi.getReports().then((res) => {
      setReports(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState message="Loading attrition reports..." />;
  if (reports.length === 0) return <EmptyState message="No attrition data available." />;

  return (
    <div className="container">
      <h2 className="text-xl font-semibold mb-4">Attrition Reports</h2>
      <TableAdvanced columns={["employeeId", "name", "reason", "dateOfExit"]} data={reports} />
    </div>
  );
};

export default AttritionReports;
