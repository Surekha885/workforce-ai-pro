import React from "react";

const TableAdvanced = ({ columns, data }) => (
  <table className="table-advanced">
    <thead>
      <tr>
        {columns.map((col) => (
          <th key={col}>{col}</th>
        ))}
      </tr>
    </thead>
    <tbody>
      {data.length > 0 ? (
        data.map((row, i) => (
          <tr key={i}>
            {columns.map((col) => (
              <td key={col}>{row[col]}</td>
            ))}
          </tr>
        ))
      ) : (
        <tr>
          <td colSpan={columns.length} className="text-center text-gray-400 py-4">
            No data available
          </td>
        </tr>
      )}
    </tbody>
  </table>
);

export default TableAdvanced;
