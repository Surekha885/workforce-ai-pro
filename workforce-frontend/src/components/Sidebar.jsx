import React, { useState } from "react";
import { Link } from "react-router-dom";

const Sidebar = () => {
  const [openDatasets, setOpenDatasets] = useState(false);
  const [openPredictions, setOpenPredictions] = useState(false);
  const [openRisk, setOpenRisk] = useState(false);
  const [openForecasting, setOpenForecasting] = useState(false);
  const [openAnalytics, setOpenAnalytics] = useState(false);
  const [openInterventions, setOpenInterventions] = useState(false);
  const [openAlerts, setOpenAlerts] = useState(false);
  const [openMonitoring, setOpenMonitoring] = useState(false);

  return (
    <aside className="bg-white-900 text-blue-400 w-64 min-h-screen p-6 shadow-lg">
      <ul className="space-y-4 text-sm">
        {/* Phase 1: Core HRMS */}
        <li><Link to="/dashboard" className="hover:text-indigo-400 no-underline">📊 Dashboard</Link></li>
        <li><Link to="/employees" className="hover:text-indigo-400 no-underline">👥 Employees</Link></li>
        <li><Link to="/departments" className="hover:text-indigo-400 no-underline">🏢 Departments</Link></li>
        <li><Link to="/attendance" className="hover:text-indigo-400 no-underline">🕒 Attendance</Link></li>
        <li><Link to="/leaves/apply" className="hover:text-indigo-400 no-underline">🌴 Leaves</Link></li>
        <li><Link to="/payroll/generate" className="hover:text-indigo-400 no-underline">💰 Payroll</Link></li>
        <li><Link to="/notifications/list" className="hover:text-indigo-400 no-underline">🔔 Notifications</Link></li>
        <li><Link to="/chat/box" className="hover:text-indigo-400 no-underline">💬 Chat</Link></li>
        <li><Link to="/documents/list" className="hover:text-indigo-400 no-underline">📄 Documents</Link></li>
        {/* Phase 3: Reports & Audit Logs */}
<li><Link to="/reports/employees" className="hover:text-indigo-400">📑 Reports</Link></li>
<li><Link to="/audit/user-activity" className="hover:text-indigo-400">📝 Audit Logs</Link></li>

{/* Phase 3: Workflow & Performance */}
<li><Link to="/workflow/tracking" className="hover:text-indigo-400">📌 Workflow</Link></li>
<li><Link to="/performance/reviews" className="hover:text-indigo-400">⭐ Performance</Link></li>

{/* Phase 3: Recommendations & Search */}
<li><Link to="/recommendations/improvement" className="hover:text-indigo-400">💡 Recommendations</Link></li>
<li><Link to="/search/multi" className="hover:text-indigo-400">🔍 Search Filters</Link></li>

{/* Phase 3: UI/UX & RBAC */}
<li><Link to="/uiux/theme" className="hover:text-indigo-400">🎨 UI/UX</Link></li>
<li><Link to="/rbac/roles" className="hover:text-indigo-400">🔐 RBAC</Link></li>

{/* Phase 3: Stability & Optimization */}
<li><Link to="/stability/growth" className="hover:text-indigo-400">📈 Stability</Link></li>
<li><Link to="/optimization/query" className="hover:text-indigo-400">⚡ Optimization</Link></li>

{/* Phase 3: Testing & Integration */}
<li><Link to="/testing/api" className="hover:text-indigo-400">🧪 Testing</Link></li>
<li><Link to="/integration/realtime" className="hover:text-indigo-400">🔄 Integration</Link></li>

        {/* Phase 2: AI Intelligence */}
        <hr className="border-gray-700 my-4" />
        <li className="text-blue-400 uppercase text-xs">AI Intelligence</li>

        {/* Datasets */}
        <li>
          <button onClick={() => setOpenDatasets(!openDatasets)} className="w-full text-left hover:text-indigo-400">
            📂 Datasets {openDatasets ? "▼" : "▶"}
          </button>
          {openDatasets && (
            <ul className="pl-6 space-y-2 mt-2">
              <li><Link to="/datasets/upload" className="hover:text-indigo-400 no-underline">⬆️ Upload Dataset</Link></li>
              <li><Link to="/datasets/validate" className="hover:text-indigo-400 no-underline">✅ Validate Dataset</Link></li>
              <li><Link to="/datasets/failed-records" className="hover:text-indigo-400 no-underline">❌ Failed Records</Link></li>
            </ul>
          )}
        </li>

        {/* Predictions */}
        <li>
          <button onClick={() => setOpenPredictions(!openPredictions)} className="w-full text-left hover:text-indigo-400">
            🔮 Predictions {openPredictions ? "▼" : "▶"}
          </button>
          {openPredictions && (
            <ul className="pl-6 space-y-2 mt-2">
              <li><Link to="/predictions/employee" className="hover:text-indigo-400 no-underline">👤 Employee Prediction</Link></li>
              <li><Link to="/predictions/department" className="hover:text-indigo-400 no-underline">🏢 Department Prediction</Link></li>
              <li><Link to="/predictions/history" className="hover:text-indigo-400 no-underline">📜 Prediction History</Link></li>
            </ul>
          )}
        </li>

        {/* Risk Monitor */}
        <li>
          <button onClick={() => setOpenRisk(!openRisk)} className="w-full text-left hover:text-indigo-400">
            ⚠️ Risk Monitor {openRisk ? "▼" : "▶"}
          </button>
          {openRisk && (
            <ul className="pl-6 space-y-2 mt-2">
              <li><Link to="/risk/high" className="hover:text-indigo-400 no-underline">🔥 High Risk Employees</Link></li>
              <li><Link to="/risk/logs" className="hover:text-indigo-400 no-underline">📝 Risk Logs</Link></li>
              <li><Link to="/risk/alerts" className="hover:text-indigo-400 no-underline">🚨 Risk Alerts</Link></li>
            </ul>
          )}
        </li>

        {/* Forecasting */}
        <li>
          <button onClick={() => setOpenForecasting(!openForecasting)} className="w-full text-left hover:text-indigo-400">
            📅 Forecasting {openForecasting ? "▼" : "▶"}
          </button>
          {openForecasting && (
            <ul className="pl-6 space-y-2 mt-2">
              <li><Link to="/forecasting/monthly" className="hover:text-indigo-400 no-underline">🗓️ Monthly Forecast</Link></li>
              <li><Link to="/forecasting/yearly" className="hover:text-indigo-400 no-underline">📆 Yearly Forecast</Link></li>
              <li><Link to="/forecasting/stability" className="hover:text-indigo-400 no-underline">📈 Stability Analysis</Link></li>
              <li><Link to="/forecasting/retention" className="hover:text-indigo-400 no-underline">🔗 Retention Forecast</Link></li>
            </ul>
          )}
        </li>

        {/* Analytics */}
        <li>
          <button onClick={() => setOpenAnalytics(!openAnalytics)} className="w-full text-left hover:text-indigo-400">
            📊 Analytics {openAnalytics ? "▼" : "▶"}
          </button>
          {openAnalytics && (
            <ul className="pl-6 space-y-2 mt-2">
              <li><Link to="/analytics/attrition" className="hover:text-indigo-400 no-underline">📉 Attrition Stats</Link></li>
              <li><Link to="/analytics/turnover" className="hover:text-indigo-400 no-underline">📉 Turnover Analytics</Link></li>
              <li><Link to="/analytics/department" className="hover:text-indigo-400 no-underline">🏢 Department Analysis</Link></li>
              <li><Link to="/analytics/trends" className="hover:text-indigo-400 no-underline">📈 Employee Trends</Link></li>
            </ul>
          )}
        </li>

        {/* Interventions */}
        <li>
          <button onClick={() => setOpenInterventions(!openInterventions)} className="w-full text-left hover:text-indigo-400">
            🛠️ Interventions {openInterventions ? "▼" : "▶"}
          </button>
          {openInterventions && (
            <ul className="pl-6 space-y-2 mt-2">
              <li><Link to="/interventions/create" className="hover:text-indigo-400 no-underline">➕ Create Intervention</Link></li>
              <li><Link to="/interventions/follow-up" className="hover:text-indigo-400 no-underline">🔄 Follow-Up Update</Link></li>
              <li><Link to="/interventions/logs" className="hover:text-indigo-400 no-underline">📜 Intervention Logs</Link></li>
            </ul>
          )}
        </li>

        {/* Smart Alerts */}
        <li>
          <button onClick={() => setOpenAlerts(!openAlerts)} className="w-full text-left hover:text-indigo-400">
            🚨 Smart Alerts {openAlerts ? "▼" : "▶"}
          </button>
          {openAlerts && (
            <ul className="pl-6 space-y-2 mt-2">
              <li><Link to="/alerts/ai" className="hover:text-indigo-400 no-underline">🤖 AI Alerts</Link></li>
              <li><Link to="/alerts/risk" className="hover:text-indigo-400 no-underline">⚠️ Risk Alerts</Link></li>
              <li><Link to="/alerts/workforce" className="hover:text-indigo-400 no-underline">👥 Workforce Alerts</Link></li>
              <li><Link to="/alerts/priority" className="hover:text-indigo-400 no-underline">⭐ Alert Priority</Link></li>
            </ul>
          )}
        </li>

        {/* Monitoring */}
        <li>
          <button onClick={() => setOpenMonitoring(!openMonitoring)} className="w-full text-left hover:text-indigo-400">
            📡 Monitoring {openMonitoring ? "▼" : "▶"}
          </button>
          {openMonitoring && (
            <ul className="pl-6 space-y-2 mt-2">
              <li><Link to="/monitoring/log" className="hover:text-indigo-400 no-underline">📝 Activity Log</Link></li>
              <li><Link to="/monitoring/logs" className="hover:text-indigo-400 no-underline">📚 Activity Logs</Link></li>
              <li><Link to="/monitoring/instability" className="hover:text-indigo-400 no-underline">⚠️ Instability Check</Link></li>
              <li><Link to="/monitoring/live" className="hover:text-indigo-400 no-underline">📡 Live Feed</Link></li>
            </ul>
          )}
        </li>
      </ul>
    </aside>
  );
};

export default Sidebar;
