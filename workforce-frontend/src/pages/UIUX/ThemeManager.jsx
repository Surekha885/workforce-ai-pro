import React, { useEffect, useState } from "react";
import { uiuxApi } from "../../api";
import LoadingState from "../../components/LoadingState";

const ThemeManager = () => {
  const [theme, setTheme] = useState("light");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    uiuxApi.getUiuxSettings().then((res) => {
      setTheme(res.data.theme || "light");
      setLoading(false);
    });
  }, []);

  const updateTheme = async (newTheme) => {
    await uiuxApi.updateUiuxSettings({ theme: newTheme });
    setTheme(newTheme);
  };

  if (loading) return <LoadingState message="Loading theme settings..." />;

  return (
    <div className="container">
      <h2 className="text-xl font-semibold mb-4">Theme Manager</h2>
      <p>Current Theme: <strong>{theme}</strong></p>
      <div className="flex gap-3 mt-3">
        <button onClick={() => updateTheme("light")} className="btn-secondary">Light</button>
        <button onClick={() => updateTheme("dark")} className="btn-primary">Dark</button>
      </div>
    </div>
  );
};

export default ThemeManager;
