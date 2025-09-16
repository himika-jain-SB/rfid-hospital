import { useState } from "react";
import { Bell, User, Sun, Moon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";

interface TopbarProps {
  showNotifications?: boolean;
  darkMode?: boolean;
  setDarkMode?: (val: boolean) => void;
}

export default function Topbar({
  showNotifications = true,
  darkMode = false,
  setDarkMode,
}: TopbarProps) {
  const [showNotificationsMenu, setShowNotificationsMenu] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showChangePassword, setShowChangePassword] = useState(false);
  const navigate = useNavigate();

  const notifications = [
    { id: 1, text: "Patient P-1042 entered restricted area" },
    { id: 2, text: "Low stock: ICU ventilator masks" },
    { id: 3, text: "Unauthorized access attempt in Pharmacy" },
  ];

  const handleViewAllNotifications = () => {
    setShowNotificationsMenu(false); // close the menu
    navigate("/admin-dashboard/alerts");
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Password changed successfully (mock)!");
    setShowChangePassword(false);
  };

  return (
    <header className="h-16 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between px-6 sticky top-0 z-30 shadow-soft">
      {/* Left Section: Company Logo */}
      <div className="flex items-center gap-2">
        <img src={logo} alt="Company Logo" className="h-12 w-auto" />
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4 relative">
        {/* Dark Mode Toggle */}
        {setDarkMode && (
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700"
          >
            {darkMode ? (
              <Sun className="w-5 h-5 text-yellow-400" />
            ) : (
              <Moon className="w-5 h-5 text-slate-600 dark:text-slate-200" />
            )}
          </button>
        )}

        {/* Notifications */}
        {showNotifications && (
          <div className="relative">
            <button
              className="relative p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700"
              onClick={() => setShowNotificationsMenu((prev) => !prev)}
            >
              <Bell className="w-5 h-5 text-slate-600 dark:text-slate-200" />
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            {showNotificationsMenu && (
              <div className="absolute right-0 mt-2 w-72 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl2 shadow-lg z-50">
                <div className="p-3 font-medium border-b dark:border-slate-700">
                  Notifications
                </div>
                <ul className="max-h-60 overflow-y-auto">
                  {notifications.map((n) => (
                    <li
                      key={n.id}
                      className="px-3 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700"
                    >
                      {n.text}
                    </li>
                  ))}
                </ul>
                <div
                  className="p-2 text-center text-xs text-brand-600 border-t dark:border-slate-700 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700"
                  onClick={handleViewAllNotifications}
                >
                  View all
                </div>
              </div>
            )}
          </div>
        )}

        {/* Profile Dropdown */}
        <div className="relative">
          <button
            className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700"
            onClick={() => setShowProfileMenu((prev) => !prev)}
          >
            <User className="w-5 h-5 text-slate-600 dark:text-slate-200" />
          </button>

          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl2 shadow-lg z-50">
              <button
                className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700"
                onClick={() => {
                  setShowProfileMenu(false);
                  setShowChangePassword(true);
                }}
              >
                Change Password
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Change Password Modal */}
      {showChangePassword && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-slate-800 rounded-xl2 shadow-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4 text-slate-700 dark:text-slate-200">
              Change Password
            </h3>
            <form onSubmit={handleChangePassword} className="space-y-4">
              <div>
                <label className="block text-sm mb-1 text-slate-600 dark:text-slate-300">
                  Old Password
                </label>
                <input
                  type="password"
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-600 px-3 py-2 text-sm dark:bg-slate-700 dark:text-slate-100"
                  required
                />
              </div>
              <div>
                <label className="block text-sm mb-1 text-slate-600 dark:text-slate-300">
                  New Password
                </label>
                <input
                  type="password"
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-600 px-3 py-2 text-sm dark:bg-slate-700 dark:text-slate-100"
                  required
                />
              </div>
              <div>
                <label className="block text-sm mb-1 text-slate-600 dark:text-slate-300">
                  Confirm Password
                </label>
                <input
                  type="password"
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-600 px-3 py-2 text-sm dark:bg-slate-700 dark:text-slate-100"
                  required
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowChangePassword(false)}
                  className="px-4 py-2 rounded-lg bg-slate-200 dark:bg-slate-600 text-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-brand-600 text-white text-sm"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </header>
  );
}
