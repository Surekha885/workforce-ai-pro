import React from "react";

const FilterPanel = ({ filters, onChange }) => (
  <div className="filter-panel">
    <h3 className="font-semibold mb-2">Filters</h3>
    {filters.map((filter) => (
      <div key={filter.name} className="mb-3">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {filter.label}
        </label>
        <input
          type="text"
          name={filter.name}
          value={filter.value}
          onChange={(e) => onChange(filter.name, e.target.value)}
          className="w-full border border-gray-300 rounded-md px-3 py-2"
        />
      </div>
    ))}
  </div>
);

export default FilterPanel;
