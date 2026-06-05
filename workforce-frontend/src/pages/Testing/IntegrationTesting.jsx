import React, { useEffect, useState } from "react";
import { testingApi } from "../../api";
import TableAdvanced from "../../components/TableAdvanced";
import LoadingState from "../../components/LoadingState";
import EmptyState from "../../components/EmptyState";

const IntegrationTesting = () => {
  const [integrationTests, setIntegrationTests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    testingApi.getTests().then((res) => {
      setIntegrationTests(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState message="Running integration tests..." />;
  if (integrationTests.length === 0) return <EmptyState message="No integration test results available." />;

  return (
    <div className="container">
      <h2 className="text-xl font-semibold mb-4">Integration Testing</h2>
      <TableAdvanced columns={["moduleA", "moduleB", "status", "remarks"]} data={integrationTests} />
    </div>
  );
};

export default IntegrationTesting;
