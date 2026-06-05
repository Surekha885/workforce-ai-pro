import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  getEmployeeStats,
  getDepartmentAnalytics,
  getPayrollOverview,
  getAttendanceSummary,
} from "../api/dashboard";

const StatCard = ({ title, value, sub, icon, color, link }) => (
  <Link
    to={link}
    className={`bg-white shadow-lg rounded-2xl p-6 hover:scale-105 transition border-l-4 ${color} block`}
  >
    <div className="flex justify-between items-start">
      <div>
        <p className="text-sm text-gray-500 font-medium">{title}</p>
        <p className="text-3xl font-extrabold text-gray-800 mt-1">{value ?? "—"}</p>
        {sub && <p className="text-xs text-gray-400 mt-1">{sub}</p>}
      </div>
      <span className="text-3xl">{icon}</span>
    </div>
  </Link>
);

const Dashboard = () => {
  const [stats, setStats] = useState({});
  const [aiStats, setAiStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true);
      setError("");
      try {
        const [empRes, deptRes, payRes, attRes] = await Promise.allSettled([
          getEmployeeStats(),
          getDepartmentAnalytics(),
          getPayrollOverview(),
          getAttendanceSummary(),
        ]);

        setStats({
          employees: empRes.status === "fulfilled" ? empRes.value.data : null,
          departments: deptRes.status === "fulfilled" ? deptRes.value.data : null,
          payroll: payRes.status === "fulfilled" ? payRes.value.data : null,
          attendance: attRes.status === "fulfilled" ? attRes.value.data : null,
        });

        setAiStats({});
      } catch (err) {
        setError("Unable to load some dashboard data.");
      } finally {
        setLoading(false);
      }
    };

    fetchAll();
  }, []);

  const emp = stats.employees;
  const dept = stats.departments;
  const pay = stats.payroll;
  const att = stats.attendance;

  return (
    <div className="p-8 bg-gradient-to-br from-indigo-50 to-blue-100 min-h-screen">
      <div className="mb-8">
        <h2 className="text-3xl font-extrabold text-indigo-700">📊 Workforce Dashboard</h2>
        <p className="text-gray-500 mt-1">Overview of HRMS & AI Intelligence</p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-white rounded-2xl p-6 shadow-lg animate-pulse">
              <div className="h-4 bg-gray-200 rounded w-2/3 mb-3"></div>
              <div className="h-8 bg-gray-200 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      ) : (
        <>
          {/* Phase 1 KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard
              title="Total Employees"
              value={emp?.total_employees ?? emp?.count ?? "—"}
              sub={emp?.active_employees ? `${emp.active_employees} active` : undefined}
              icon="👥"
              color="border-indigo-500"
              link="/dashboard/employee-stats"
            />
            <StatCard
              title="Departments"
              value={dept?.total_departments ?? dept?.count ?? (Array.isArray(dept) ? dept.length : "—")}
              sub="Click for analytics"
              icon="🏢"
              color="border-purple-500"
              link="/dashboard/department-analytics"
            />
            <StatCard
              title="Monthly Payroll"
              value={pay?.total_payroll ? `₹${Number(pay.total_payroll).toLocaleString()}` : "—"}
              sub={pay?.month ?? "Current month"}
              icon="💰"
              color="border-yellow-500"
              link="/dashboard/payroll-overview"
            />
            <StatCard
              title="Attendance Today"
              value={att?.present_today ?? att?.attendance_rate ?? "—"}
              sub={att?.absent_today != null ? `${att.absent_today} absent` : "Today's summary"}
              icon="🕒"
              color="border-green-500"
              link="/dashboard/attendance-summary"
            />
          </div>

          {/* Phase 2 AI Intelligence Overview */}
          <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
            <h3 className="text-lg font-bold text-gray-700 mb-4">🤖 AI Intelligence Overview</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard
                title="Datasets Processed"
                value={aiStats?.datasets_processed ?? "—"}
                sub="Validated & Cleaned"
                icon="📂"
                color="border-blue-500"
                link="/datasets/upload"
              />
              <StatCard
                title="Predictions Generated"
                value={aiStats?.predictions_count ?? "—"}
                sub="Employee & Department"
                icon="🔮"
                color="border-pink-500"
                link="/predictions/employee"
              />
              <StatCard
                title="High-Risk Employees"
                value={aiStats?.high_risk_count ?? "—"}
                sub="Monitored by AI"
                icon="⚠️"
                color="border-red-500"
                link="/risk/high"
              />
              <StatCard
                title="Forecast Accuracy"
                value={aiStats?.forecast_accuracy ? `${aiStats.forecast_accuracy}%` : "—"}
                sub="Predictive performance"
                icon="📈"
                color="border-green-500"
                link="/forecasting/monthly"
              />
              <StatCard
                title="Analytics Reports"
                value={aiStats?.analytics_reports ?? "—"}
                sub="Attrition & Turnover"
                icon="📊"
                color="border-purple-500"
                link="/analytics/attrition"
              />
              <StatCard
                title="Interventions Logged"
                value={aiStats?.interventions_count ?? "—"}
                sub="Follow-ups & Actions"
                icon="🛠️"
                color="border-orange-500"
                link="/interventions/create"
              />
              <StatCard
                title="Smart Alerts"
                value={aiStats?.alerts_count ?? "—"}
                sub="AI-driven notifications"
                icon="🚨"
                color="border-pink-500"
                link="/alerts/ai"
              />
              <StatCard
                title="Monitoring Logs"
                value={aiStats?.monitoring_logs ?? "—"}
                sub="System activity feed"
                icon="📡"
                color="border-gray-500"
                link="/monitoring/log"
              />

               {/* Phase 3 Enterprise Modules */}
<div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
  <h3 className="text-lg font-bold text-gray-700 mb-4">🏢 Phase 3 Enterprise Modules</h3>
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
    <StatCard
      title="Reports"
      value="—"
      sub="Employee & Payroll"
      icon="📑"
      color="border-indigo-500"
      link="/reports/employees"
    />
    <StatCard
      title="Audit Logs"
      value="—"
      sub="System & User Activity"
      icon="📝"
      color="border-red-500"
      link="/audit/user-activity"
    />
    <StatCard
      title="Workflow"
      value="—"
      sub="Tasks & Tracking"
      icon="📌"
      color="border-blue-500"
      link="/workflow/tracking"
    />
    <StatCard
      title="Performance"
      value="—"
      sub="Reviews & Ratings"
      icon="⭐"
      color="border-yellow-500"
      link="/performance/reviews"
    />
    <StatCard
      title="Recommendations"
      value="—"
      sub="AI Suggestions"
      icon="💡"
      color="border-green-500"
      link="/recommendations/improvement"
    />
    <StatCard
      title="Search Filters"
      value="—"
      sub="Advanced Filtering"
      icon="🔍"
      color="border-purple-500"
      link="/search/multi"
    />
    <StatCard
      title="UI/UX"
      value="—"
      sub="Layout & Theme"
      icon="🎨"
      color="border-pink-500"
      link="/uiux/theme"
    />
    <StatCard
      title="RBAC"
      value="—"
      sub="Roles & Permissions"
      icon="🔐"
      color="border-gray-500"
      link="/rbac/roles"
    />
    <StatCard
      title="Stability"
      value="—"
      sub="Growth & Retention"
      icon="📈"
      color="border-green-500"
      link="/stability/growth"
    />
    <StatCard
      title="Optimization"
      value="—"
      sub="System Performance"
      icon="⚡"
      color="border-orange-500"
      link="/optimization/query"
    />
    <StatCard
      title="Testing"
      value="—"
      sub="API & UI Validation"
      icon="🧪"
      color="border-indigo-500"
      link="/testing/api"
    />
    <StatCard
      title="Integration"
      value="—"
      sub="Real-Time Sync"
      icon="🔄"
      color="border-blue-500"
      link="/integration/realtime"
    />
  </div>
</div>

            </div>
          </div>

          {/* Quick Links (Phase 1 + Phase 2) */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-lg font-bold text-gray-700 mb-4">⚡ Quick Actions</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { label: "Add Employee", to: "/employees/new", icon: "➕" },
                { label: "Mark Attendance", to: "/attendance", icon: "✅" },
                { label: "Apply Leave", to: "/leaves/apply", icon: "🌴" },
                { label: "Generate Payroll", to: "/payroll/generate", icon: "💸" },
                { label: "Upload Dataset", to: "/datasets/upload", icon: "📂" },
                { label: "Run Prediction", to: "/predictions/employee", icon: "🔮" },
                { label: "Monitor Risk", to: "/risk/high", icon: "⚠️" },
                { label: "Forecasting", to: "/forecasting/monthly", icon: "📈" },
                { label: "Analytics", to: "/analytics/attrition", icon: "📊" },
                                { label: "Interventions", to: "/interventions/create", icon: "🛠️" },
                { label: "Smart Alerts", to: "/alerts/ai", icon: "🚨" },
                { label: "Monitoring", to: "/monitoring/log", icon: "📡" },
                { label: "Reports", to: "/reports/employees", icon: "📑" },
{ label: "Audit Logs", to: "/audit/user-activity", icon: "📝" },
{ label: "Workflow", to: "/workflow/tracking", icon: "📌" },
{ label: "Performance", to: "/performance/reviews", icon: "⭐" },
{ label: "Recommendations", to: "/recommendations/improvement", icon: "💡" },
{ label: "Search Filters", to: "/search/multi", icon: "🔍" },
{ label: "UI/UX", to: "/uiux/theme", icon: "🎨" },
{ label: "RBAC", to: "/rbac/roles", icon: "🔐" },
{ label: "Stability", to: "/stability/growth", icon: "📈" },
{ label: "Optimization", to: "/optimization/query", icon: "⚡" },
{ label: "Testing", to: "/testing/api", icon: "🧪" },
{ label: "Integration", to: "/integration/realtime", icon: "🔄" },

              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="flex items-center gap-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-medium text-sm rounded-xl px-4 py-3 transition no-underline"
                >
                  <span>{item.icon}</span> {item.label}
                </Link>
              ))}
            </div>
          </div>
        </>
      )}

      {error && (
        <div className="mt-6 bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm">
          ⚠️ {error}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
