import React, { useEffect, useState } from "react";
import { getDepartments } from "../../api/departments";

const DepartmentList = () => {
  const [departments, setDepartments] = useState([]);

  useEffect(() => {
    getDepartments().then((res) => setDepartments(res.data));
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Departments</h2>
      <table className="min-w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2 border">ID</th>
            <th className="p-2 border">Name</th>
          </tr>
        </thead>
        <tbody>
          {departments.map((dept) => (
            <tr key={dept.id}>
              <td className="p-2 border">{dept.id}</td>
              <td className="p-2 border">{dept.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DepartmentList;

