import React, { useEffect, useState } from "react";
import { getPayrollOverview } from "../../api/dashboard";

const PayrollOverview = () => {
  const [overview, setOverview] = useState(null);

  useEffect(() => {
    getPayrollOverview().then((res) => setOverview(res.data));
  }, []);

  return (
    <div className="p-8 bg-gradient-to-r from-yellow-50 to-orange-100 min-h-screen">
      <h2 className="text-2xl font-bold text-orange-700 mb-6">💰 Payroll Overview</h2>
      {overview ? (
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <pre>{JSON.stringify(overview, null, 2)}</pre>
        </div>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
};

export default PayrollOverview;
