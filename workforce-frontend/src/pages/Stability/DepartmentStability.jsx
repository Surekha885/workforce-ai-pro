import React, { useEffect, useState } from "react";
import { stabilityApi } from "../../api";
import TableAdvanced from "../../components/TableAdvanced";
import LoadingState from "../../components/LoadingState";
import EmptyState from "../../components/EmptyState";

const DepartmentStability = () => {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    stabilityApi.getStabilityData().then((res) => {
      setDepartments(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState message="Loading department stability scores..." />;
  if (departments.length === 0) return <EmptyState message="No stability scores available." />;

  return (
    <div className="container">
      <h2 className="text-xl font-semibold mb-4">Department Stability Scoring</h2>
      <TableAdvanced columns={["department", "stabilityScore", "growthRate"]} data={departments} />
    </div>
  );
};

export default DepartmentStability;
