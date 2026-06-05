import React, { useState } from "react";
import { searchFiltersApi } from "../../api";
import FilterPanel from "../../components/FilterPanel";
import TableAdvanced from "../../components/TableAdvanced";

const MultiFilterSearch = () => {
  const [filters, setFilters] = useState([
    { name: "department", label: "Department", value: "" },
    { name: "riskLevel", label: "Risk Level", value: "" },
    { name: "payrollMonth", label: "Payroll Month", value: "" },
    { name: "attendanceStatus", label: "Attendance Status", value: "" },
  ]);
  const [results, setResults] = useState([]);

  const handleChange = (name, value) => {
    setFilters(filters.map((f) => (f.name === name ? { ...f, value } : f)));
  };

  const applyFilters = async () => {
    const res = await searchFiltersApi.applySearchFilters(
      Object.fromEntries(filters.map((f) => [f.name, f.value]))
    );
    setResults(res.data);
  };

  return (
    <div className="container">
      <h2 className="text-xl font-semibold mb-4">Multi-Filter Search</h2>
      <FilterPanel filters={filters} onChange={handleChange} />
      <button onClick={applyFilters} className="btn-primary mt-3">Apply Filters</button>
      <TableAdvanced columns={["employeeId", "name", "department", "status"]} data={results} />
    </div>
  );
};

export default MultiFilterSearch;
