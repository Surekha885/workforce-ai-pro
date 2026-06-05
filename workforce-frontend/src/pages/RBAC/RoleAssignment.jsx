import React, { useState } from "react";
import { rbacApi } from "../../api";
import TableAdvanced from "../../components/TableAdvanced";

const RoleAssignment = () => {
  const [assignments, setAssignments] = useState([]);

  const assignRole = async () => {
    const res = await rbacApi.createRole({ name: "Employee", description: "Basic access" });
    setAssignments([...assignments, res.data]);
  };

  return (
    <div className="container">
      <h2 className="text-xl font-semibold mb-4">Role Assignment</h2>
      <button onClick={assignRole} className="btn-primary mb-3">Assign Employee Role</button>
      <TableAdvanced columns={["userId", "userName", "role"]} data={assignments} />
    </div>
  );
};

export default RoleAssignment;
