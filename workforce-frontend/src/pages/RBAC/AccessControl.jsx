import React, { useEffect, useState } from "react";
import { rbacApi } from "../../api";
import TableAdvanced from "../../components/TableAdvanced";
import LoadingState from "../../components/LoadingState";
import EmptyState from "../../components/EmptyState";

const AccessControl = () => {
  const [access, setAccess] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    rbacApi.getRoles().then((res) => {
      setAccess(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState message="Loading access control..." />;
  if (access.length === 0) return <EmptyState message="No access rules found." />;

  return (
    <div className="container">
      <h2 className="text-xl font-semibold mb-4">Access Control</h2>
      <TableAdvanced columns={["role", "resource", "permission"]} data={access} />
    </div>
  );
};

export default AccessControl;
