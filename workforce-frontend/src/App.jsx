import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import ProtectedRoute from "./components/ProtectedRoute";

// ─── Auth Pages ───────────────────────────────────────────────
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import ForgotPassword from "./pages/Auth/ForgotPassword";
import ResetPassword from "./pages/Auth/ResetPassword";

// ─── Dashboard ────────────────────────────────────────────────
import Dashboard from "./pages/Dashboard";
import EmployeeStats from "./pages/Dashboard/EmployeeStats";
import AttendanceSummary from "./pages/Dashboard/AttendanceSummary";
import PayrollOverview from "./pages/Dashboard/PayrollOverview";
import DepartmentAnalytics from "./pages/Dashboard/DepartmentAnalytics";

// ─── Employees ────────────────────────────────────────────────
import EmployeeList from "./pages/Employees/EmployeeList";
import EmployeeForm from "./pages/Employees/EmployeeForm";
import EmployeeDetails from "./pages/Employees/EmployeeDetails";

// ─── Departments ──────────────────────────────────────────────
import DepartmentList from "./pages/Departments/DepartmentList";
import DepartmentForm from "./pages/Departments/DepartmentForm";
import DepartmentStats from "./pages/Departments/DepartmentStats";

// ─── Attendance ───────────────────────────────────────────────
import MarkAttendance from "./pages/Attendance/MarkAttendance";
import AttendanceReport from "./pages/Attendance/AttendanceReport";
import CheckInOut from "./pages/Attendance/CheckInOut";

// ─── Leaves ───────────────────────────────────────────────────
import ApplyLeave from "./pages/Leaves/ApplyLeave";
import LeaveReport from "./pages/Leaves/LeaveReport";
import LeaveBalance from "./pages/Leaves/LeaveBalance";
import LeavePolicies from "./pages/Leaves/LeavePolicies";

// ─── Payroll ──────────────────────────────────────────────────
import GeneratePayroll from "./pages/Payroll/GeneratePayroll";
import PayrollDetails from "./pages/Payroll/PayrollDetails";
import SalaryBreakdown from "./pages/Payroll/SalaryBreakdown";
import AddBonus from "./pages/Payroll/AddBonus";

// ─── Notifications ────────────────────────────────────────────
import NotificationList from "./pages/Notifications/NotificationList";
import NotificationHistory from "./pages/Notifications/NotificationHistory";
import MarkRead from "./pages/Notifications/MarkRead";

// ─── Chat ─────────────────────────────────────────────────────
import ChatBox from "./pages/Chat/ChatBox";
import ChatHistory from "./pages/Chat/ChatHistory";
import CommunicationLogs from "./pages/Chat/CommunicationLogs";

// ─── Documents ────────────────────────────────────────────────
import UploadDocument from "./pages/Documents/UploadDocument";
import ListDocuments from "./pages/Documents/ListDocuments";
import DeleteDocument from "./pages/Documents/DeleteDocument";

// ─── Phase 2: AI Intelligence Modules ─────────────────────────
import UploadDataset from "./pages/Datasets/UploadDataset";
import ValidateDataset from "./pages/Datasets/ValidateDataset";
import FailedRecords from "./pages/Datasets/FailedRecords";

import EmployeePrediction from "./pages/Predictions/EmployeePrediction";
import DepartmentPrediction from "./pages/Predictions/DepartmentPrediction";
import PredictionHistory from "./pages/Predictions/PredictionHistory";

import HighRiskEmployees from "./pages/RiskMonitor/HighRiskEmployees";
import RiskLogs from "./pages/RiskMonitor/RiskLogs";
import RiskAlerts from "./pages/RiskMonitor/RiskAlerts";

import MonthlyForecast from "./pages/Forecasting/MonthlyForecast";
import YearlyForecast from "./pages/Forecasting/YearlyForecast";
import StabilityAnalysis from "./pages/Forecasting/StabilityAnalysis";
import RetentionForecast from "./pages/Forecasting/RetentionForecast";

import AttritionStats from "./pages/Analytics/AttritionStats";
import TurnoverAnalytics from "./pages/Analytics/TurnoverAnalytics";
import DepartmentAnalysis from "./pages/Analytics/DepartmentAnalysis";
import EmployeeTrendReports from "./pages/Analytics/EmployeeTrendReports";

import CreateIntervention from "./pages/Interventions/CreateIntervention";
import FollowUpUpdate from "./pages/Interventions/FollowUpUpdate";
import InterventionLogs from "./pages/Interventions/InterventionLogs";

import AiAlerts from "./pages/SmartAlerts/AiAlerts";
import RiskAlertEngine from "./pages/SmartAlerts/RiskAlerts";
import WorkforceAlerts from "./pages/SmartAlerts/WorkforceAlerts";
import AlertPriority from "./pages/SmartAlerts/AlertPriority";

import LogActivity from "./pages/Monitoring/LogActivity";
import ActivityLogs from "./pages/Monitoring/ActivityLogs";
import InstabilityCheck from "./pages/Monitoring/InstabilityCheck";
import LiveFeed from "./pages/Monitoring/LiveFeed";

// ─── Phase 3: Reports & Export System ─────────────────────────
import EmployeeReports from "./pages/Reports/EmployeeReports";
import AttritionReports from "./pages/Reports/AttritionReports";
import PayrollReports from "./pages/Reports/PayrollReports";
import AttendanceReports from "./pages/Reports/AttendanceReports";
import ExportReports from "./pages/Reports/ExportReports";

// ─── Phase 3: Audit Logs & Activity Tracking ──────────────────
import UserActivity from "./pages/AuditLogs/UserActivity";
import SystemAudit from "./pages/AuditLogs/SystemAudit";
import ActionHistory from "./pages/AuditLogs/ActionHistory";
import ChangeMonitoring from "./pages/AuditLogs/ChangeMonitoring";

// ─── Phase 3: Workflow & Task Management ──────────────────────
import TaskAssignment from "./pages/Workflow/TaskAssignment";
import WorkflowTracking from "./pages/Workflow/WorkflowTracking";
import TaskStatus from "./pages/Workflow/TaskStatus";
import DueDateMonitor from "./pages/Workflow/DueDateMonitor";

// ─── Phase 3: Performance Review System ──────────────────────
import EmployeeReviews from "./pages/Performance/EmployeeReviews";
import PerformanceRatings from "./pages/Performance/PerformanceRatings";
import ReviewHistory from "./pages/Performance/ReviewHistory";
import GoalTracking from "./pages/Performance/GoalTracking";

// ─── Phase 3: AI Recommendation Engine ───────────────────────
import ImprovementSuggestions from "./pages/Recommendations/ImprovementSuggestions";
import OptimizationTips from "./pages/Recommendations/OptimizationTips";
import TeamInsights from "./pages/Recommendations/TeamInsights";
import DepartmentRecommendations from "./pages/Recommendations/DepartmentRecommendations";

// ─── Phase 3: Advanced Search & Filtering ─────────────────────
import MultiFilterSearch from "./pages/SearchFilters/MultiFilterSearch";
import DepartmentFilters from "./pages/SearchFilters/DepartmentFilters";
import RiskLevelFilters from "./pages/SearchFilters/RiskLevelFilters";
import PayrollAttendanceFilters from "./pages/SearchFilters/PayrollAttendanceFilters";

// ─── Phase 3: Professional Enterprise UI/UX ──────────────────
import LayoutSettings from "./pages/UIUX/LayoutSettings";
import ThemeManager from "./pages/UIUX/ThemeManager";
import ResponsivePreview from "./pages/UIUX/ResponsivePreview";

// ─── Phase 3: Role-Based Access Control (RBAC) ───────────────
import RoleManagement from "./pages/RBAC/RoleManagement";
import AccessControl from "./pages/RBAC/AccessControl";
import PermissionMatrix from "./pages/RBAC/PermissionMatrix";
import RoleAssignment from "./pages/RBAC/RoleAssignment";

// ─── Phase 3: Workforce Stability Engine ─────────────────────
import GrowthPrediction from "./pages/Stability/GrowthPrediction";
import DepartmentStability from "./pages/Stability/DepartmentStability";
import StabilityRetentionForecast from "./pages/Stability/RetentionForecast";

// ─── Phase 3: System Optimization & Scalability ──────────────
import QueryOptimization from "./pages/Optimization/QueryOptimization";
import ApiPerformance from "./pages/Optimization/ApiPerformance";
import DatabaseOptimization from "./pages/Optimization/DatabaseOptimization";
import StateOptimization from "./pages/Optimization/StateOptimization";

// ─── Phase 3: Testing & Validation ───────────────────────────
import ApiTesting from "./pages/Testing/ApiTesting";
import AiPredictionTesting from "./pages/Testing/AiPredictionTesting";
import UiValidation from "./pages/Testing/UiValidation";
import IntegrationTesting from "./pages/Testing/IntegrationTesting";

// ─── Phase 3: Frontend & Backend Integration ─────────────────
import ApiIntegration from "./pages/Integration/ApiIntegration";
import GlobalState from "./pages/Integration/GlobalState";
import LoadingErrorHandling from "./pages/Integration/LoadingErrorHandling";
import RealTimeSync from "./pages/Integration/RealTimeSync";


// ─── Fallback ─────────────────────────────────────────────────
const NotFound = () => (
  <div className="p-8 text-center">
    <h2 className="text-3xl font-bold text-red-600">404 — Page Not Found</h2>
    <p className="mt-2 text-gray-500">The route you requested does not exist.</p>
  </div>
);

const AppContent = () => {
  const location = useLocation();
  const authRoutes = ["/login", "/register", "/forgot-password", "/reset-password"];
  const isAuthPage = authRoutes.includes(location.pathname);

  return (
    <>
      {!isAuthPage && <Navbar />}
      <div className={`flex ${isAuthPage ? "items-center justify-center min-h-screen bg-slate-100" : ""}`}>
        {!isAuthPage && <Sidebar />}
        <main className={`${isAuthPage ? "w-full max-w-md mx-auto p-6" : "flex-1 p-6 bg-gray-50 min-h-screen"}`}>
          <Routes>
            {/* Public routes */}
            <Route path="/" element={<Navigate replace to="/login" />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />

            {/* Protected routes */}
            {/* Dashboard */}
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/dashboard/employee-stats" element={<ProtectedRoute><EmployeeStats /></ProtectedRoute>} />
            <Route path="/dashboard/attendance-summary" element={<ProtectedRoute><AttendanceSummary /></ProtectedRoute>} />
            <Route path="/dashboard/payroll-overview" element={<ProtectedRoute><PayrollOverview /></ProtectedRoute>} />
            <Route path="/dashboard/department-analytics" element={<ProtectedRoute><DepartmentAnalytics /></ProtectedRoute>} />

            {/* Employees */}
            <Route path="/employees" element={<ProtectedRoute><EmployeeList /></ProtectedRoute>} />
            <Route path="/employees/new" element={<ProtectedRoute><EmployeeForm /></ProtectedRoute>} />
            <Route path="/employees/:id" element={<ProtectedRoute><EmployeeDetails /></ProtectedRoute>} />

            {/* Departments */}
            <Route path="/departments" element={<ProtectedRoute><DepartmentList /></ProtectedRoute>} />
            <Route path="/departments/new" element={<ProtectedRoute><DepartmentForm /></ProtectedRoute>} />
            <Route path="/departments/stats" element={<ProtectedRoute><DepartmentStats /></ProtectedRoute>} />

            {/* Attendance */}
            <Route path="/attendance" element={<ProtectedRoute><MarkAttendance /></ProtectedRoute>} />
            <Route path="/attendance/report" element={<ProtectedRoute><AttendanceReport /></ProtectedRoute>} />
            <Route path="/attendance/check-in-out" element={<ProtectedRoute><CheckInOut /></ProtectedRoute>} />

            {/* Leaves */}
            <Route path="/leaves/apply" element={<ProtectedRoute><ApplyLeave /></ProtectedRoute>} />
            <Route path="/leaves/report" element={<ProtectedRoute><LeaveReport /></ProtectedRoute>} />
            <Route path="/leaves/balance" element={<ProtectedRoute><LeaveBalance /></ProtectedRoute>} />
            <Route path="/leaves/policies" element={<ProtectedRoute><LeavePolicies /></ProtectedRoute>} />

            {/* Payroll */}
            <Route path="/payroll/generate" element={<ProtectedRoute><GeneratePayroll /></ProtectedRoute>} />
            <Route path="/payroll/details" element={<ProtectedRoute><PayrollDetails /></ProtectedRoute>} />
            <Route path="/payroll/breakdown" element={<ProtectedRoute><SalaryBreakdown /></ProtectedRoute>} />
            <Route path="/payroll/bonus" element={<ProtectedRoute><AddBonus /></ProtectedRoute>} />

            {/* Notifications */}
            <Route path="/notifications/list" element={<ProtectedRoute><NotificationList /></ProtectedRoute>} />
            <Route path="/notifications/history" element={<ProtectedRoute><NotificationHistory /></ProtectedRoute>} />
            <Route path="/notifications/mark-read" element={<ProtectedRoute><MarkRead /></ProtectedRoute>} />

            {/* Chat */}
            <Route path="/chat/box" element={<ProtectedRoute><ChatBox /></ProtectedRoute>} />
            <Route path="/chat/history" element={<ProtectedRoute><ChatHistory /></ProtectedRoute>} />
            <Route path="/chat/logs" element={<ProtectedRoute><CommunicationLogs /></ProtectedRoute>} />

            {/* Documents */}
            <Route path="/documents/upload" element={<ProtectedRoute><UploadDocument /></ProtectedRoute>} />
            <Route path="/documents/list" element={<ProtectedRoute><ListDocuments /></ProtectedRoute>} />
            <Route path="/documents/delete" element={<ProtectedRoute><DeleteDocument /></ProtectedRoute>} />

                        {/* Phase 2: Datasets */}
            <Route path="/datasets/upload" element={<ProtectedRoute><UploadDataset /></ProtectedRoute>} />
            <Route path="/datasets/validate" element={<ProtectedRoute><ValidateDataset /></ProtectedRoute>} />
            <Route path="/datasets/failed-records" element={<ProtectedRoute><FailedRecords /></ProtectedRoute>} />

            {/* Phase 2: Predictions */}
            <Route path="/predictions/employee" element={<ProtectedRoute><EmployeePrediction /></ProtectedRoute>} />
            <Route path="/predictions/department" element={<ProtectedRoute><DepartmentPrediction /></ProtectedRoute>} />
            <Route path="/predictions/history" element={<ProtectedRoute><PredictionHistory /></ProtectedRoute>} />

            {/* Phase 2: Risk Monitor */}
            <Route path="/risk/high" element={<ProtectedRoute><HighRiskEmployees /></ProtectedRoute>} />
            <Route path="/risk/logs" element={<ProtectedRoute><RiskLogs /></ProtectedRoute>} />
            <Route path="/risk/alerts" element={<ProtectedRoute><RiskAlerts /></ProtectedRoute>} />

            {/* Phase 2: Forecasting */}
            <Route path="/forecasting/monthly" element={<ProtectedRoute><MonthlyForecast /></ProtectedRoute>} />
            <Route path="/forecasting/yearly" element={<ProtectedRoute><YearlyForecast /></ProtectedRoute>} />
            <Route path="/forecasting/stability" element={<ProtectedRoute><StabilityAnalysis /></ProtectedRoute>} />
            <Route path="/forecasting/retention" element={<ProtectedRoute><RetentionForecast /></ProtectedRoute>} />

            {/* Phase 2: Analytics */}
            <Route path="/analytics/attrition" element={<ProtectedRoute><AttritionStats /></ProtectedRoute>} />
            <Route path="/analytics/turnover" element={<ProtectedRoute><TurnoverAnalytics /></ProtectedRoute>} />
            <Route path="/analytics/department" element={<ProtectedRoute><DepartmentAnalysis /></ProtectedRoute>} />
            <Route path="/analytics/trends" element={<ProtectedRoute><EmployeeTrendReports /></ProtectedRoute>} />

            {/* Phase 2: Interventions */}
            <Route path="/interventions/create" element={<ProtectedRoute><CreateIntervention /></ProtectedRoute>} />
            <Route path="/interventions/follow-up" element={<ProtectedRoute><FollowUpUpdate /></ProtectedRoute>} />
            <Route path="/interventions/logs" element={<ProtectedRoute><InterventionLogs /></ProtectedRoute>} />

            {/* Phase 2: Smart Alerts */}
            <Route path="/alerts/ai" element={<ProtectedRoute><AiAlerts /></ProtectedRoute>} />
            <Route path="/alerts/risk" element={<ProtectedRoute><RiskAlertEngine /></ProtectedRoute>} />
            <Route path="/alerts/workforce" element={<ProtectedRoute><WorkforceAlerts /></ProtectedRoute>} />
            <Route path="/alerts/priority" element={<ProtectedRoute><AlertPriority /></ProtectedRoute>} />

            {/* Phase 2: Monitoring */}
            <Route path="/monitoring/log" element={<ProtectedRoute><LogActivity /></ProtectedRoute>} />
            <Route path="/monitoring/logs" element={<ProtectedRoute><ActivityLogs /></ProtectedRoute>} />
            <Route path="/monitoring/instability" element={<ProtectedRoute><InstabilityCheck /></ProtectedRoute>} />
            <Route path="/monitoring/live" element={<ProtectedRoute><LiveFeed /></ProtectedRoute>} />

                        {/* Phase 3: Reports & Export System */}
            <Route path="/reports/employees" element={<ProtectedRoute><EmployeeReports /></ProtectedRoute>} />
            <Route path="/reports/attrition" element={<ProtectedRoute><AttritionReports /></ProtectedRoute>} />
            <Route path="/reports/payroll" element={<ProtectedRoute><PayrollReports /></ProtectedRoute>} />
            <Route path="/reports/attendance" element={<ProtectedRoute><AttendanceReports /></ProtectedRoute>} />
            <Route path="/reports/export" element={<ProtectedRoute><ExportReports /></ProtectedRoute>} />

            {/* Phase 3: Audit Logs & Activity Tracking */}
            <Route path="/audit/user-activity" element={<ProtectedRoute><UserActivity /></ProtectedRoute>} />
            <Route path="/audit/system" element={<ProtectedRoute><SystemAudit /></ProtectedRoute>} />
            <Route path="/audit/actions" element={<ProtectedRoute><ActionHistory /></ProtectedRoute>} />
            <Route path="/audit/changes" element={<ProtectedRoute><ChangeMonitoring /></ProtectedRoute>} />

            {/* Phase 3: Workflow & Task Management */}
            <Route path="/workflow/assign" element={<ProtectedRoute><TaskAssignment /></ProtectedRoute>} />
            <Route path="/workflow/tracking" element={<ProtectedRoute><WorkflowTracking /></ProtectedRoute>} />
            <Route path="/workflow/status" element={<ProtectedRoute><TaskStatus /></ProtectedRoute>} />
            <Route path="/workflow/due-dates" element={<ProtectedRoute><DueDateMonitor /></ProtectedRoute>} />

            {/* Phase 3: Performance Review System */}
            <Route path="/performance/reviews" element={<ProtectedRoute><EmployeeReviews /></ProtectedRoute>} />
            <Route path="/performance/ratings" element={<ProtectedRoute><PerformanceRatings /></ProtectedRoute>} />
            <Route path="/performance/history" element={<ProtectedRoute><ReviewHistory /></ProtectedRoute>} />
            <Route path="/performance/goals" element={<ProtectedRoute><GoalTracking /></ProtectedRoute>} />

            {/* Phase 3: AI Recommendation Engine */}
            <Route path="/recommendations/improvement" element={<ProtectedRoute><ImprovementSuggestions /></ProtectedRoute>} />
            <Route path="/recommendations/optimization" element={<ProtectedRoute><OptimizationTips /></ProtectedRoute>} />
            <Route path="/recommendations/team-insights" element={<ProtectedRoute><TeamInsights /></ProtectedRoute>} />
            <Route path="/recommendations/department" element={<ProtectedRoute><DepartmentRecommendations /></ProtectedRoute>} />

            {/* Phase 3: Advanced Search & Filtering */}
            <Route path="/search/multi" element={<ProtectedRoute><MultiFilterSearch /></ProtectedRoute>} />
            <Route path="/search/department" element={<ProtectedRoute><DepartmentFilters /></ProtectedRoute>} />
            <Route path="/search/risk" element={<ProtectedRoute><RiskLevelFilters /></ProtectedRoute>} />
            <Route path="/search/payroll-attendance" element={<ProtectedRoute><PayrollAttendanceFilters /></ProtectedRoute>} />

            {/* Phase 3: Professional Enterprise UI/UX */}
            <Route path="/uiux/layout" element={<ProtectedRoute><LayoutSettings /></ProtectedRoute>} />
            <Route path="/uiux/theme" element={<ProtectedRoute><ThemeManager /></ProtectedRoute>} />
            <Route path="/uiux/responsive" element={<ProtectedRoute><ResponsivePreview /></ProtectedRoute>} />

            {/* Phase 3: Role-Based Access Control */}
            <Route path="/rbac/roles" element={<ProtectedRoute><RoleManagement /></ProtectedRoute>} />
            <Route path="/rbac/access" element={<ProtectedRoute><AccessControl /></ProtectedRoute>} />
            <Route path="/rbac/permissions" element={<ProtectedRoute><PermissionMatrix /></ProtectedRoute>} />
            <Route path="/rbac/assign" element={<ProtectedRoute><RoleAssignment /></ProtectedRoute>} />

            {/* Phase 3: Workforce Stability Engine */}
            <Route path="/stability/growth" element={<ProtectedRoute><GrowthPrediction /></ProtectedRoute>} />
            <Route path="/stability/departments" element={<ProtectedRoute><DepartmentStability /></ProtectedRoute>} />
            <Route path="/stability/retention" element={<ProtectedRoute><StabilityRetentionForecast /></ProtectedRoute>} />

            {/* Phase 3: System Optimization & Scalability */}
            <Route path="/optimization/query" element={<ProtectedRoute><QueryOptimization /></ProtectedRoute>} />
            <Route path="/optimization/api" element={<ProtectedRoute><ApiPerformance /></ProtectedRoute>} />
            <Route path="/optimization/database" element={<ProtectedRoute><DatabaseOptimization /></ProtectedRoute>} />
            <Route path="/optimization/state" element={<ProtectedRoute><StateOptimization /></ProtectedRoute>} />

            {/* Phase 3: Testing & Validation */}
            <Route path="/testing/api" element={<ProtectedRoute><ApiTesting /></ProtectedRoute>} />
            <Route path="/testing/ai" element={<ProtectedRoute><AiPredictionTesting /></ProtectedRoute>} />
            <Route path="/testing/ui" element={<ProtectedRoute><UiValidation /></ProtectedRoute>} />
            <Route path="/testing/integration" element={<ProtectedRoute><IntegrationTesting /></ProtectedRoute>} />

            {/* Phase 3: Frontend & Backend Integration */}
            <Route path="/integration/api" element={<ProtectedRoute><ApiIntegration /></ProtectedRoute>} />
            <Route path="/integration/state" element={<ProtectedRoute><GlobalState /></ProtectedRoute>} />
            <Route path="/integration/errors" element={<ProtectedRoute><LoadingErrorHandling /></ProtectedRoute>} />
            <Route path="/integration/realtime" element={<ProtectedRoute><RealTimeSync /></ProtectedRoute>} />


            {/* Fallback */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </>
  );
};

const App = () => (
  <Router>
    <AppContent />
  </Router>
);

export default App;
