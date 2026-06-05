import React, { useState } from "react";
import { searchFiltersApi } from "../../api";
import FilterPanel from "../../components/FilterPanel";
import TableAdvanced from "../../components/TableAdvanced";
import LoadingState from "../../components/LoadingState";
import EmptyState from "../../components/EmptyState";

const PayrollAttendanceFilters = () => {
  const [filters, setFilters] = useState([
    { name: "payrollMonth", label: "Payroll Month", value: "" },
    { name: "attendanceStatus", label: "Attendance Status", value: "" },
  ]);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleChange = (name, value) => {
    setFilters(filters.map((f) => (f.name === name ? { ...f, value } : f)));
  };

  const applyFilters = async () => {
    setLoading(true);
    try {
      const payload = Object.fromEntries(filters.map((f) => [f.name, f.value]));
      const res = await searchFiltersApi.applySearchFilters(payload);
      setResults(res.data);
    } catch (err) {
      console.error("Error applying payroll/attendance filters:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h2 className="text-xl font-semibold mb-4">Payroll & Attendance Filters</h2>
      <FilterPanel filters={filters} onChange={handleChange} />
      <button onClick={applyFilters} className="btn-primary mt-3">
        Apply Filters
      </button>

      {loading ? (
        <LoadingState message="Fetching payroll & attendance data..." />
      ) : results.length === 0 ? (
        <EmptyState message="No records found for selected filters." />
      ) : (
        <TableAdvanced
          columns={["employeeId", "name", "department", "payrollMonth", "attendanceStatus"]}
          data={results}
        />
      )}
    </div>
  );
};

export default PayrollAttendanceFilters;
