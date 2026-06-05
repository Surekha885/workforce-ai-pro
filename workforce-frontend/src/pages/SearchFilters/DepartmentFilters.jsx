import React, { useState } from "react";
import { searchFiltersApi } from "../../api";
import FilterPanel from "../../components/FilterPanel";
import TableAdvanced from "../../components/TableAdvanced";

const DepartmentFilters = () => {
  const [filters, setFilters] = useState([{ name: "department", label: "Department", value: "" }]);
  const [results, setResults] = useState([]);

  const handleChange = (name, value) => {
    setFilters([{ name, label: "Department", value }]);
  };

  const applyFilters = async () => {
    const res = await searchFiltersApi.applySearchFilters({ department: filters[0].value });
    setResults(res.data);
  };

  return (
    <div className="container">
      <h2 className="text-xl font-semibold mb-4">Department Filters</h2>
      <FilterPanel filters={filters} onChange={handleChange} />
      <button onClick={applyFilters} className="btn-primary mt-3">Apply Filter</button>
      <TableAdvanced columns={["employeeId", "name", "department"]} data={results} />
    </div>
  );
};

export default DepartmentFilters;
