import { Outlet, NavLink, useNavigate } from "react-router-dom";
import {
  Hospital,
  LayoutDashboard,
  Users,
  Stethoscope,
  BedDouble,
  Activity,
  Bell,
  Settings,
  Database,
  MapPin,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useState, useEffect } from "react";
import Topbar from "../ui/Topbar";

const links = [
  { to: "/admin-dashboard/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/admin-dashboard/patients", label: "Patient Tracking", icon: Users },
  { to: "/admin-dashboard/equipment", label: "Equipment", icon: Stethoscope },
  { to: "/admin-dashboard/staff", label: "Staff Movement", icon: Activity },
  { to: "/admin-dashboard/staff-attendance", label: "Staff Attendance", icon: Users },
  { to: "/admin-dashboard/doctor-assignments", label: "Doctor Assignments", icon: Stethoscope },
  { to: "/admin-dashboard/reports", label: "Reports", icon: Database },
  { to: "/admin-dashboard/alerts", label: "Alerts", icon: Bell },
  { to: "/admin-dashboard/logs", label: "Compliance Logs", icon: Hospital },
  { to: "/admin-dashboard/asset-tracker", label: "Asset Tracker", icon: MapPin },
];

export default function AdminLayout() {
  const navigate = useNavigate();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [darkMode, setDarkMode] = useState<boolean>(
    () => localStorage.getItem("theme") === "dark"
  );

  const handleLogout = () => {
    localStorage.removeItem("role");
    localStorage.removeItem("user");
    navigate("/login");
  };

  // Apply/remove dark mode class on html
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen w-full flex bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100">
      {/* Sidebar */}
      <aside
        className={`h-full bg-white dark:bg-slate-800 shadow-soft border-r border-slate-100 dark:border-slate-700 flex flex-col transition-all duration-300 ${
          isCollapsed ? "w-20" : "w-64"
        }`}
      >
        {/* Header */}
        <div className="h-16 flex items-center justify-between px-4 border-b dark:border-slate-700">
          <div className="flex items-center gap-2">
            <Hospital className="w-6 h-6 text-brand-600" />
            {!isCollapsed && <div className="font-semibold">RFID Hospital</div>}
          </div>
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-700"
          >
            {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
        </div>

        {/* Nav Links */}
        <nav className="flex-1 p-3 space-y-1 overflow-auto scrollbar-thin">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-lg transition ${
                  isActive
                    ? "bg-brand-50 dark:bg-slate-700 text-brand-700 dark:text-brand-400"
                    : "hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300"
                }`
              }
            >
              <Icon className="w-5 h-5" />
              {!isCollapsed && <span className="text-sm">{label}</span>}
            </NavLink>
          ))}
        </nav>

        {/* Logout Button */}
        <div className="p-3 border-t dark:border-slate-700">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-slate-700 w-full"
          >
            <LogOut className="w-5 h-5" />
            {!isCollapsed && "Logout"}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1">
        {/* Topbar gets dark mode toggle + notifications */}
        <Topbar showNotifications={true} darkMode={darkMode} setDarkMode={setDarkMode} />
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
