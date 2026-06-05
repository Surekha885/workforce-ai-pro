import React, { useEffect, useState } from "react";
import { getEmployeeById } from "../../api/employees";

const EmployeeDetails = ({ id }) => {
  const [employee, setEmployee] = useState(null);

  useEffect(() => {
    getEmployeeById(id).then((res) => setEmployee(res.data));
  }, [id]);

  if (!employee) return <p>Loading...</p>;

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Employee Details</h2>
      <p><strong>ID:</strong> {employee.id}</p>
      <p><strong>Name:</strong> {employee.name}</p>
      <p><strong>Designation:</strong> {employee.designation}</p>
    </div>
  );
};

export default EmployeeDetails;
