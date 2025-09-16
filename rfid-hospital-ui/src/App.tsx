import { Routes, Route, Navigate } from "react-router-dom";
import AdminLayout from "./layout/AdminLayout";
import Dashboard from "./pages/Dashboard";
import PatientManagement from "./pages/PatientManagement";
import EquipmentTracking from "./pages/EquipmentTracking";
import StaffMovement from "./pages/StaffMovement";
import PharmacyInventory from "./pages/PharmacyInventory";
import Reports from "./pages/Reports";
import Alerts from "./pages/Alerts";
import Admin from "./pages/Admin";
import ComplianceLogs from "./pages/ComplianceLogs";
import AssetTracker from "./pages/AssetTracker";

import Login from "./pages/Login";
import DoctorLayout from "./layout/DoctorLayout";
import DoctorDashboard from "./pages/DoctorDashboard";
import FloorPlan from "./pages/FloorPlan";
import PatientInfo from "./pages/PatientInfo";
import StaffAttendance from "./pages/StaffAttendance";
import DoctorAssignments from "./pages/DoctorAssignments";

import ProtectedRoute from "./components/ProtectedRoute";
import PatientDetail from "./pages/PatientDetail";

export default function App() {
  return (
    <Routes>
      {/* Login */}
      <Route path="/login" element={<Login />} />

      {/* Admin Dashboard (all existing modules) */}
      <Route
        path="/admin-dashboard/*"
        element={
          <ProtectedRoute role="admin">
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/admin-dashboard/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="patients" element={<PatientManagement />} />
        <Route path="equipment" element={<EquipmentTracking />} />
        <Route path="staff" element={<StaffMovement />} />
        <Route path="rooms" element={<PharmacyInventory />} />
        <Route path="reports" element={<Reports />} />
        <Route path="alerts" element={<Alerts />} />
        <Route path="admin" element={<Admin />} />
        <Route path="logs" element={<ComplianceLogs />} />
        <Route path="asset-tracker" element={<AssetTracker />} />

        {/* ✅ New Pages */}
        <Route path="staff-attendance" element={<StaffAttendance />} />
        <Route path="doctor-assignments" element={<DoctorAssignments />} />
      </Route>

      {/* Doctor Dashboard */}
      <Route
        path="/doctor-dashboard/*"
        element={
          <ProtectedRoute role="doctor">
            <DoctorLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<DoctorDashboard />} />
        <Route path="floor-plan" element={<FloorPlan />} />
        <Route path="patient/:id" element={<PatientDetail />} />
        <Route path="patients" element={<PatientInfo />} />
      </Route>

      {/* Default redirect */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
