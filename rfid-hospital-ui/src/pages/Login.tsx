import { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Login() {
  const [activeTab, setActiveTab] = useState<"admin" | "doctor">("admin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [captcha, setCaptcha] = useState(generateCaptcha());
  const [captchaInput, setCaptchaInput] = useState("");
  const navigate = useNavigate();

  function generateCaptcha() {
    return Math.random().toString(36).substring(2, 8).toUpperCase();
  }

  const refreshCaptcha = () => {
    setCaptcha(generateCaptcha());
    setCaptchaInput("");
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    if (captcha !== captchaInput.toUpperCase()) {
      alert("Captcha does not match!");
      return;
    }

    if (email && password) {
      const user = { email, role: activeTab };
      localStorage.setItem("user", JSON.stringify(user));

      if (activeTab === "admin") {
        navigate("/admin-dashboard");
      } else {
        navigate("/doctor-dashboard");
      }
    } else {
      alert("Please enter email and password.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-brand-50 to-slate-100">
      <div className="bg-white p-8 rounded-xl2 shadow-soft w-full max-w-md">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <img src={logo} alt="Company Logo" className="h-14 w-auto" />
        </div>

        <h2 className="text-2xl font-semibold text-center text-slate-700 mb-2">
          RFID Hospital Portal
        </h2>
        <p className="text-center text-slate-500 mb-6 text-sm">
          Secure access for Admins and Doctors
        </p>

        {/* Role Tabs */}
        <div className="flex justify-center mb-6 space-x-4">
          {["admin", "doctor"].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab as "admin" | "doctor")}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                activeTab === tab
                  ? "bg-brand-600 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-5">
          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-slate-600">
              Email
            </label>
            <input
              type="email"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-brand-300 focus:outline-none"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-slate-600">
              Password
            </label>
            <input
              type="password"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-brand-300 focus:outline-none"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* Captcha */}
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">
              Captcha
            </label>
            <div className="flex items-center gap-3 mb-2">
              <div className="px-4 py-2 bg-slate-100 rounded-lg font-mono tracking-widest text-slate-700">
                {captcha}
              </div>
              <button
                type="button"
                onClick={refreshCaptcha}
                className="text-sm text-brand-600 hover:underline"
              >
                Refresh
              </button>
            </div>
            <input
              type="text"
              placeholder="Enter captcha code"
              value={captchaInput}
              onChange={(e) => setCaptchaInput(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-brand-300 focus:outline-none"
              required
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-2 bg-brand-600 text-white rounded-lg text-sm font-medium hover:bg-brand-700 transition"
          >
            Sign in as {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
          </button>
        </form>
      </div>
    </div>
  );
}
