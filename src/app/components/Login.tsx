import { Bird, Lock, Mail, Sun, Moon, ChevronRight, Shield, ClipboardList, CircleUser } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router";
import { useTheme } from "../contexts/ThemeContext";
import { useUserRole, UserRole } from "../contexts/UserRoleContext";

const roleCards = [
  {
    role: "super-admin" as UserRole,
    label: "Super Administrator",
    desc: "User Mgmt · Rates · System · Audit Log",
    icon: Shield,
    color: "amber",
  },
  {
    role: "hr" as UserRole,
    label: "Payroll Admin / HR",
    desc: "Employees · DTR · Leave · Payroll · Reports",
    icon: ClipboardList,
    color: "blue",
  },
  {
    role: "employee" as UserRole,
    label: "Employee",
    desc: "Clock In · My DTR · Leave · Payslip",
    icon: CircleUser,
    color: "emerald",
  },
];

const colorMap = {
  amber: {
    card: "border-slate-200 bg-white hover:border-amber-300 hover:ring-1 hover:ring-amber-300 dark:border-slate-700/50 dark:bg-slate-800/50 dark:hover:border-amber-500/50 dark:hover:ring-amber-500/50",
    label: "text-slate-900 dark:text-slate-100",
    icon: "text-amber-600 bg-amber-50 dark:text-amber-400 dark:bg-amber-400/10",
    chevron: "text-slate-400 group-hover:text-amber-500 dark:text-slate-500 dark:group-hover:text-amber-400",
  },
  blue: {
    card: "border-slate-200 bg-white hover:border-blue-300 hover:ring-1 hover:ring-blue-300 dark:border-slate-700/50 dark:bg-slate-800/50 dark:hover:border-blue-500/50 dark:hover:ring-blue-500/50",
    label: "text-slate-900 dark:text-slate-100",
    icon: "text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-400/10",
    chevron: "text-slate-400 group-hover:text-blue-500 dark:text-slate-500 dark:group-hover:text-blue-400",
  },
  emerald: {
    card: "border-slate-200 bg-white hover:border-emerald-300 hover:ring-1 hover:ring-emerald-300 dark:border-slate-700/50 dark:bg-slate-800/50 dark:hover:border-emerald-500/50 dark:hover:ring-emerald-500/50",
    label: "text-slate-900 dark:text-slate-100",
    icon: "text-emerald-600 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-400/10",
    chevron: "text-slate-400 group-hover:text-emerald-500 dark:text-slate-500 dark:group-hover:text-emerald-400",
  },
};

export function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { isDark, toggleDark } = useTheme();
  const { setRole } = useUserRole();

  const handleDemoLogin = (role: UserRole) => {
    setRole(role);
    localStorage.setItem("isAuthenticated", "true");
    navigate("/dashboard");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRole("hr");
    localStorage.setItem("isAuthenticated", "true");
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8 transition-colors">
      <div className="absolute top-4 right-4">
        <button
          onClick={toggleDark}
          aria-label="Toggle dark mode"
          className="p-2.5 rounded-full text-slate-500 hover:bg-slate-200 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors"
        >
          {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </button>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <div className="flex justify-center items-center gap-3 mb-6">
          <div className="h-12 w-12 rounded-xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-600/20">
            <Bird className="h-7 w-7 text-white" />
          </div>
          <div className="text-left">
            <div className="flex items-center gap-2">
              <span className="font-bold text-2xl tracking-tight text-slate-900 dark:text-white">Wing Assistant</span>
              <span className="text-[10px] font-bold tracking-wider uppercase bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300 px-2 py-0.5 rounded-full">PRISM</span>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Enterprise Payroll System</p>
          </div>
        </div>
      </div>

      <div className="mt-2 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white dark:bg-slate-900 py-8 px-8 shadow-xl shadow-slate-200/50 dark:shadow-none sm:rounded-2xl border border-slate-200 dark:border-slate-800">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-6">Sign in to your account</h2>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Email address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-2.5 h-5 w-5 text-slate-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 block w-full py-2.5 border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-950 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-shadow"
                  placeholder="name@company.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-2.5 h-5 w-5 text-slate-400" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 block w-full py-2.5 border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-950 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-shadow"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900"
            >
              Sign in
            </button>
          </form>

          <div className="mt-8 mb-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200 dark:border-slate-800" />
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="px-3 bg-white dark:bg-slate-900 text-slate-400 dark:text-slate-500 font-medium uppercase tracking-wider">
                  Quick Access Demo
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {roleCards.map((r) => {
              const c = colorMap[r.color as keyof typeof colorMap];
              return (
                <button
                  key={r.role}
                  onClick={() => handleDemoLogin(r.role)}
                  className={`group w-full flex items-center gap-4 px-4 py-3.5 rounded-xl border transition-all duration-200 ${c.card}`}
                >
                  <div className={`h-10 w-10 rounded-lg flex items-center justify-center flex-shrink-0 ${c.icon}`}>
                    <r.icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1 text-left">
                    <p className={`text-sm font-semibold ${c.label}`}>{r.label}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{r.desc}</p>
                  </div>
                  <ChevronRight className={`h-5 w-5 flex-shrink-0 transition-transform group-hover:translate-x-0.5 ${c.chevron}`} />
                </button>
              );
            })}
          </div>
        </div>

        <p className="mt-8 text-center text-sm text-slate-500 dark:text-slate-500">
          © {new Date().getFullYear()} Wing Assistant PRISM.<br />All rights reserved.
        </p>
      </div>
    </div>
  );
}
