import React, { useEffect, useState } from "react";
import { uiuxApi } from "../../api";
import LoadingState from "../../components/LoadingState";

const LayoutSettings = () => {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    uiuxApi.getUiuxSettings().then((res) => {
      setSettings(res.data);
      setLoading(false);
    });
  }, []);

  const updateLayout = async (newSettings) => {
    await uiuxApi.updateUiuxSettings(newSettings);
    setSettings(newSettings);
  };

  if (loading) return <LoadingState message="Loading layout settings..." />;

  return (
    <div className="container">
      <h2 className="text-xl font-semibold mb-4">Layout Settings</h2>
      <pre className="bg-gray-100 p-4 rounded-md">{JSON.stringify(settings, null, 2)}</pre>
      <button onClick={() => updateLayout({ sidebar: "collapsed" })} className="btn-primary mt-3">
        Collapse Sidebar
      </button>
    </div>
  );
};

export default LayoutSettings;
