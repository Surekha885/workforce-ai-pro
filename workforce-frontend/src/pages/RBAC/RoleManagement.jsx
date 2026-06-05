import React, { useEffect, useState } from "react";
import { rbacApi } from "../../api";
import TableAdvanced from "../../components/TableAdvanced";
import LoadingState from "../../components/LoadingState";
import EmptyState from "../../components/EmptyState";

const RoleManagement = () => {
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    rbacApi.getRoles().then((res) => {
      setRoles(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState message="Loading roles..." />;
  if (roles.length === 0) return <EmptyState message="No roles defined." />;

  return (
    <div className="container">
      <h2 className="text-xl font-semibold mb-4">Role Management</h2>
      <TableAdvanced columns={["id", "name", "description"]} data={roles} />
    </div>
  );
};

export default RoleManagement;
