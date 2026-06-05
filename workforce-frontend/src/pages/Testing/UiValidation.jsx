import React, { useEffect, useState } from "react";
import { testingApi } from "../../api";
import TableAdvanced from "../../components/TableAdvanced";
import LoadingState from "../../components/LoadingState";
import EmptyState from "../../components/EmptyState";

const UiValidation = () => {
  const [validations, setValidations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    testingApi.getTests().then((res) => {
      setValidations(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState message="Validating UI components..." />;
  if (validations.length === 0) return <EmptyState message="No UI validation results available." />;

  return (
    <div className="container">
      <h2 className="text-xl font-semibold mb-4">UI Validation</h2>
      <TableAdvanced columns={["component", "testCase", "status", "remarks"]} data={validations} />
    </div>
  );
};

export default UiValidation;
