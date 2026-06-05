import React, { useEffect, useState } from "react";
import { testingApi } from "../../api";
import TableAdvanced from "../../components/TableAdvanced";
import LoadingState from "../../components/LoadingState";
import EmptyState from "../../components/EmptyState";

const ApiTesting = () => {
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    testingApi.getTests().then((res) => {
      setTests(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState message="Running API tests..." />;
  if (tests.length === 0) return <EmptyState message="No API test results available." />;

  return (
    <div className="container">
      <h2 className="text-xl font-semibold mb-4">API Testing</h2>
      <TableAdvanced columns={["endpoint", "status", "responseTime", "result"]} data={tests} />
    </div>
  );
};

export default ApiTesting;
