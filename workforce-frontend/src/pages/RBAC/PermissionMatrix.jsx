import React, { useEffect, useState } from "react";
import { rbacApi } from "../../api";
import TableAdvanced from "../../components/TableAdvanced";
import LoadingState from "../../components/LoadingState";
import EmptyState from "../../components/EmptyState";

const PermissionMatrix = () => {
  const [matrix, setMatrix] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    rbacApi.getRoles().then((res) => {
      setMatrix(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState message="Loading permission matrix..." />;
  if (matrix.length === 0) return <EmptyState message="No permissions defined." />;

  return (
    <div className="container">
      <h2 className="text-xl font-semibold mb-4">Permission Matrix</h2>
      <TableAdvanced columns={["role", "module", "read", "write", "delete"]} data={matrix} />
    </div>
  );
};

export default PermissionMatrix;
