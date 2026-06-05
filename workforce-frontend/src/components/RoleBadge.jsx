import React from "react";

const RoleBadge = ({ role }) => {
  const roleClass = {
    ADMIN: "role-admin",
    HR: "role-hr",
    MANAGER: "role-manager",
    EMPLOYEE: "role-employee",
  }[role] || "role-employee";

  return <span className={`role-badge ${roleClass}`}>{role}</span>;
};

export default RoleBadge;
