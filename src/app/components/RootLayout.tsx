import { Outlet, NavLink } from "react-router";
import {
  LayoutDashboard, Users, Bird, FileText, Menu, X, LogOut, Sun, Moon,
  UserCog, SlidersHorizontal, Wrench, ScrollText,
  Clock, ShieldCheck, CalendarX, Calculator, Banknote, Receipt,
  Timer, Calendar, Pencil, CalendarPlus, FileCheck, CircleUser, DollarSign,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router";
import { useTheme } from "../contexts/ThemeContext";
import { useUserRole, UserRole } from "../contexts/UserRoleContext";

const navByRole: Record<UserRole, { name: string; href: string; icon: React.ElementType }[]> = {
  "super-admin": [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "User Management", href: "/dashboard/user-management", icon: UserCog },
    { name: "Configurable Rates", href: "/dashboard/configurable-rates", icon: SlidersHorizontal },
    { name: "System Maintenance", href: "/dashboard/system-maintenance", icon: Wrench },
    { name: "Audit Log", href: "/dashboard/audit-log", icon: ScrollText },
  ],
  hr: [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Employee Management", href: "/dashboard/employees", icon: Users },
    { name: "DTR Management", href: "/dashboard/dtr", icon: Clock },
    { name: "Attendance Verification", href: "/dashboard/attendance", icon: ShieldCheck },
    { name: "Leave Management", href: "/dashboard/leave", icon: CalendarX },
    { name: "Allowances Management", href: "/dashboard/allowances", icon: DollarSign },
    { name: "Payroll Computation", href: "/dashboard/payroll-computation", icon: Calculator },
    { name: "Payroll Management", href: "/dashboard/payroll", icon: Banknote },
    { name: "Report Generation", href: "/dashboard/reports", icon: FileText },
    { name: "Payslip Generation", href: "/dashboard/payslip-generation", icon: Receipt },
  ],
  employee: [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Clock In / Out", href: "/dashboard/clock-in", icon: Timer },
    { name: "My DTR", href: "/dashboard/dtr-view", icon: Calendar },
    { name: "Attendance Correction", href: "/dashboard/correction", icon: Pencil },
    { name: "Leave Application", href: "/dashboard/leave-application", icon: CalendarPlus },
    { name: "My Payslip", href: "/dashboard/payslip", icon: FileCheck },
    { name: "My Profile", href: "/dashboard/profile", icon: CircleUser },
  ],
};

const roleMeta: Record<UserRole, { label: string; color: string; badge: string; avatarBg: string; avatar: string }> = {
  "super-admin": {
    label: "Super Administrator",
    color: "amber",
    badge: "bg-amber-100 text-amber-700 border border-amber-200 dark:border-amber-800/30 dark:bg-amber-500/10 dark:text-amber-400",
    avatarBg: "bg-gradient-to-br from-amber-400 to-amber-600",
    avatar: "SA",
  },
  hr: {
    label: "Payroll Admin / HR",
    color: "blue",
    badge: "bg-blue-100 text-blue-700 border border-blue-200 dark:border-blue-800/30 dark:bg-blue-500/10 dark:text-blue-400",
    avatarBg: "bg-gradient-to-br from-blue-500 to-blue-700",
    avatar: "HR",
  },
  employee: {
    label: "Employee",
    color: "emerald",
    badge: "bg-emerald-100 text-emerald-700 border border-emerald-200 dark:border-emerald-800/30 dark:bg-emerald-500/10 dark:text-emerald-400",
    avatarBg: "bg-gradient-to-br from-emerald-400 to-emerald-600",
    avatar: "EM",
  },
};

const activeLinkClass: Record<string, string> = {
  amber: "bg-slate-100 text-amber-700 dark:bg-slate-800/50 dark:text-amber-400",
  blue: "bg-slate-100 text-blue-700 dark:bg-slate-800/50 dark:text-blue-400",
  emerald: "bg-slate-100 text-emerald-700 dark:bg-slate-800/50 dark:text-emerald-400",
};
const activeIconClass: Record<string, string> = {
  amber: "text-amber-600 dark:text-amber-400",
  blue: "text-blue-600 dark:text-blue-400",
  emerald: "text-emerald-600 dark:text-emerald-400",
};

export function RootLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { isDark, toggleDark } = useTheme();
  const { role, setRole } = useUserRole();

  const effectiveRole: UserRole = role ?? "hr";
  const navigation = navByRole[effectiveRole];
  const meta = roleMeta[effectiveRole];
  const activeClass = activeLinkClass[meta.color];
  const activeIconCls = activeIconClass[meta.color];

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    setRole(null);
    navigate("/");
  };

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `group flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 ${
      isActive
        ? activeClass
        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/50 dark:hover:text-slate-100"
    }`;

  const iconClass = (isActive: boolean) =>
    `mr-3 h-5 w-5 flex-shrink-0 transition-colors ${
      isActive
        ? activeIconCls
        : "text-slate-400 group-hover:text-slate-500 dark:text-slate-500 dark:group-hover:text-slate-300"
    }`;

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-white border-r border-slate-200 dark:bg-slate-950 dark:border-slate-800">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-5 border-b border-slate-100 dark:border-slate-800/50">
        <div className="h-9 w-9 rounded-xl bg-blue-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-blue-600/20">
          <Bird className="h-5 w-5 text-white" />
        </div>
        <div>
          <span className="font-bold text-base tracking-tight text-slate-900 dark:text-white">Wing Assistant</span>
          <span className="ml-1.5 text-[10px] font-bold tracking-wider uppercase bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300 px-1.5 py-0.5 rounded-md">PRISM</span>
        </div>
      </div>

      {/* Role badge */}
      <div className="px-5 py-4">
        <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold tracking-wide ${meta.badge}`}>
          {meta.label}
        </span>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-4 pb-4 space-y-1 overflow-y-auto">
        {navigation.map((item) => (
          <NavLink
            key={item.name}
            to={item.href}
            end={item.href === "/dashboard"}
            className={linkClass}
            onClick={() => setMobileMenuOpen(false)}
          >
            {({ isActive }) => (
              <>
                <item.icon className={iconClass(isActive)} />
                {item.name}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <div className="border-t border-slate-200 dark:border-slate-800/50 p-4">
        <button
          onClick={handleLogout}
          className="w-full group flex items-center px-3 py-2.5 text-sm font-medium rounded-lg text-slate-600 hover:bg-red-50 hover:text-red-700 dark:text-slate-400 dark:hover:bg-red-500/10 dark:hover:text-red-400 transition-all duration-200"
        >
          <LogOut className="mr-3 h-5 w-5 text-slate-400 group-hover:text-red-500 dark:text-slate-500 dark:group-hover:text-red-400" />
          Sign out
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-900">
      {/* Desktop Sidebar */}
      <div className="hidden md:flex md:w-64 md:flex-col flex-shrink-0">
        <SidebarContent />
      </div>

      {/* Mobile Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-40 flex">
          <div
            className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative flex flex-col w-72 z-50 shadow-2xl">
            <div className="absolute top-3 right-3">
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-1.5 rounded-lg bg-slate-100/50 hover:bg-slate-200 dark:bg-slate-800/50 dark:hover:bg-slate-700 transition-colors"
              >
                <X className="h-5 w-5 text-slate-600 dark:text-slate-300" />
              </button>
            </div>
            <SidebarContent />
          </div>
        </div>
      )}

      {/* Main content */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        {/* Top bar */}
        <div className="flex-shrink-0 flex h-16 bg-white/80 backdrop-blur-md border-b border-slate-200 dark:bg-slate-950/80 dark:border-slate-800 items-center px-4 sm:px-6 gap-4 sticky top-0 z-10">
          <button
            className="md:hidden p-2 -ml-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="flex-1" />

          {/* Dark mode toggle */}
          <button
            onClick={toggleDark}
            aria-label="Toggle dark mode"
            className="p-2 rounded-full text-slate-500 hover:text-slate-700 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:bg-slate-800 transition-colors"
          >
            {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>

          <div className="h-6 w-px bg-slate-200 dark:bg-slate-700 mx-1" />

          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 leading-none">Admin User</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-none">
                {meta.label}
              </p>
            </div>
            <div className={`h-9 w-9 rounded-full ${meta.avatarBg} flex items-center justify-center text-white text-sm font-bold shadow-sm ring-2 ring-white dark:ring-slate-900`}>
              {meta.avatar}
            </div>
          </div>
        </div>

        {/* Page content */}
        <main className="flex-1 relative overflow-y-auto focus:outline-none">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
