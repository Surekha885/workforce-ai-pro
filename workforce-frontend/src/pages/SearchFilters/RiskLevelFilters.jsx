import React, { useState } from "react";
import { searchFiltersApi } from "../../api";
import FilterPanel from "../../components/FilterPanel";
import TableAdvanced from "../../components/TableAdvanced";
import LoadingState from "../../components/LoadingState";
import EmptyState from "../../components/EmptyState";

const RiskLevelFilters = () => {
  const [filters, setFilters] = useState([
    { name: "riskLevel", label: "Risk Level", value: "" },
  ]);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleChange = (name, value) => {
    setFilters([{ name, label: "Risk Level", value }]);
  };

  const applyFilters = async () => {
    setLoading(true);
    try {
      const res = await searchFiltersApi.applySearchFilters({
        riskLevel: filters[0].value,
      });
      setResults(res.data);
    } catch (err) {
      console.error("Error applying risk level filter:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h2 className="text-xl font-semibold mb-4">Risk Level Filters</h2>
      <FilterPanel filters={filters} onChange={handleChange} />
      <button onClick={applyFilters} className="btn-primary mt-3">
        Apply Filter
      </button>

      {loading ? (
        <LoadingState message="Fetching risk level data..." />
      ) : results.length === 0 ? (
        <EmptyState message="No employees found for this risk level." />
      ) : (
        <TableAdvanced
          columns={["employeeId", "name", "department", "riskLevel"]}
          data={results}
        />
      )}
    </div>
  );
};

export default RiskLevelFilters;
