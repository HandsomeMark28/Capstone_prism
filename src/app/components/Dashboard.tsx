import { useUserRole } from "../contexts/UserRoleContext";
import {
  Users, DollarSign, TrendingUp, Calendar, ShieldCheck,
  Activity, AlertTriangle, CheckCircle, Clock, ClipboardList,
  Timer, FileCheck, CalendarX,
} from "lucide-react";

/* ─── Super Admin Dashboard ─────────────────────────────────────── */
function SuperAdminDashboard() {
  const systemStats = [
    { name: "Total Users", value: "52", icon: Users, color: "text-amber-600 bg-amber-50 dark:text-amber-400 dark:bg-amber-400/10", border: "border-amber-200 dark:border-amber-800/30", sub: "+2 this month" },
    { name: "Active Sessions", value: "12", icon: Activity, color: "text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-400/10", border: "border-blue-200 dark:border-blue-800/30", sub: "Right now" },
    { name: "System Status", value: "Online", icon: ShieldCheck, color: "text-emerald-600 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-400/10", border: "border-emerald-200 dark:border-emerald-800/30", sub: "All systems normal" },
    { name: "Audit Events Today", value: "23", icon: ScrollIcon, color: "text-purple-600 bg-purple-50 dark:text-purple-400 dark:bg-purple-400/10", border: "border-purple-200 dark:border-purple-800/30", sub: "4 flagged" },
  ];

  const recentAudit = [
    { time: "09:42 AM", user: "HR Admin", action: "Processed Payroll", module: "Payroll", flag: false },
    { time: "09:15 AM", user: "Admin2", action: "Updated SSS Rates", module: "Config. Rates", flag: false },
    { time: "08:55 AM", user: "Admin1", action: "Deactivated User EMP009", module: "User Mgmt", flag: false },
    { time: "08:30 AM", user: "Unknown", action: "Failed Login (3x)", module: "Auth", flag: true },
    { time: "08:12 AM", user: "HR Admin", action: "Generated Payslips", module: "Payslip", flag: false },
  ];

  const userBreakdown = [
    { role: "Super Administrator", count: 2, color: "bg-amber-500" },
    { role: "Payroll Admin / HR", count: 8, color: "bg-blue-500" },
    { role: "Employee", count: 42, color: "bg-emerald-500" },
  ];

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">System Overview</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Super Administrator control panel</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20 dark:bg-emerald-500/10 dark:text-emerald-400 dark:ring-emerald-500/20">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            System Online
          </span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        {systemStats.map((s) => (
          <div key={s.name} className={`bg-white dark:bg-slate-900 rounded-xl shadow-sm border ${s.border} p-5 flex flex-col justify-between`}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{s.name}</p>
                <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">{s.value}</p>
              </div>
              <div className={`rounded-lg p-2.5 ${s.color}`}>
                <s.icon className="h-5 w-5" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-xs text-slate-500 dark:text-slate-400">
              {s.sub}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        {/* Recent Audit */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800">
          <div className="px-6 py-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <h2 className="font-semibold text-slate-900 dark:text-white">Recent Audit Log</h2>
            <button className="text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300">View all</button>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {recentAudit.map((e, i) => (
              <div key={i} className="px-6 py-4 flex items-center justify-between text-sm group hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                <div className="flex items-center gap-4">
                  {e.flag
                    ? <div className="h-8 w-8 rounded-full bg-red-50 flex items-center justify-center dark:bg-red-500/10 flex-shrink-0"><AlertTriangle className="h-4 w-4 text-red-600 dark:text-red-400" /></div>
                    : <div className="h-8 w-8 rounded-full bg-emerald-50 flex items-center justify-center dark:bg-emerald-500/10 flex-shrink-0"><CheckCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400" /></div>}
                  <div>
                    <p className="font-medium text-slate-900 dark:text-white">{e.action}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{e.user} <span className="mx-1 text-slate-300 dark:text-slate-600">•</span> {e.module}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{e.time}</p>
                  {e.flag && <span className="mt-1 inline-block px-2 py-0.5 text-[10px] font-medium bg-red-50 text-red-700 ring-1 ring-inset ring-red-600/20 dark:bg-red-500/10 dark:text-red-400 dark:ring-red-500/20 rounded-md">Flagged</span>}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* User Breakdown */}
        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800">
          <div className="px-6 py-5 border-b border-slate-200 dark:border-slate-800">
            <h2 className="font-semibold text-slate-900 dark:text-white">Users by Role</h2>
          </div>
          <div className="p-6 space-y-6">
            {userBreakdown.map((u) => (
              <div key={u.role}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-medium text-slate-700 dark:text-slate-300">{u.role}</span>
                  <span className="font-semibold text-slate-900 dark:text-white">{u.count}</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2 overflow-hidden">
                  <div
                    className={`${u.color} h-full rounded-full transition-all duration-500 ease-in-out`}
                    style={{ width: `${(u.count / 52) * 100}%` }}
                  />
                </div>
              </div>
            ))}
            <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-500 dark:text-slate-400">Total System Users</span>
                <span className="text-lg font-bold text-slate-900 dark:text-white">52</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ScrollIcon({ className }: { className?: string }) {
  return <ClipboardList className={className} />;
}

/* ─── HR Dashboard ───────────────────────────────────────────────── */
function HRDashboard() {
  const stats = [
    { name: "Total Employees", value: "234", icon: Users, color: "text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-400/10", border: "border-blue-200 dark:border-blue-800/30", sub: "8 departments" },
    { name: "Pending Leave", value: "7", icon: CalendarX, color: "text-orange-600 bg-orange-50 dark:text-orange-400 dark:bg-orange-400/10", border: "border-orange-200 dark:border-orange-800/30", sub: "Needs review" },
    { name: "DTR Exceptions", value: "3", icon: AlertTriangle, color: "text-red-600 bg-red-50 dark:text-red-400 dark:bg-red-400/10", border: "border-red-200 dark:border-red-800/30", sub: "Unverified" },
    { name: "Next Payroll", value: "Mar 31", icon: Calendar, color: "text-emerald-600 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-400/10", border: "border-emerald-200 dark:border-emerald-800/30", sub: "4 days away" },
  ];

  const recentPayrolls = [
    { period: "March 1–15", employees: 234, amount: 243646, status: "Completed" },
    { period: "February 16–28", employees: 234, amount: 243647, status: "Completed" },
    { period: "February 1–15", employees: 232, amount: 239840, status: "Completed" },
  ];

  const pendingItems = [
    { type: "Leave Request", name: "Maria Santos", detail: "Sick Leave · Mar 28–29", urgency: "high" },
    { type: "Leave Request", name: "Juan Dela Cruz", detail: "Vacation Leave · Apr 1–5", urgency: "medium" },
    { type: "DTR Correction", name: "Ana Reyes", detail: "Mar 20 · Missing Time-In", urgency: "medium" },
    { type: "Leave Request", name: "Pedro Garcia", detail: "Emergency Leave · Mar 27", urgency: "high" },
  ];

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Payroll Overview</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Payroll Admin / HR dashboard</p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        {stats.map((s) => (
          <div key={s.name} className={`bg-white dark:bg-slate-900 rounded-xl shadow-sm border ${s.border} p-5 flex flex-col justify-between`}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{s.name}</p>
                <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">{s.value}</p>
              </div>
              <div className={`rounded-lg p-2.5 ${s.color}`}>
                <s.icon className="h-5 w-5" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-xs text-slate-500 dark:text-slate-400">
              {s.sub}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
        {/* Recent Payrolls */}
        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col">
          <div className="px-6 py-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <h2 className="font-semibold text-slate-900 dark:text-white">Recent Payroll Runs</h2>
            <button className="text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300">View history</button>
          </div>
          <div className="flex-1 overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800">
              <thead className="bg-slate-50 dark:bg-slate-800/50">
                <tr>
                  <th className="px-6 py-3.5 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Period</th>
                  <th className="px-6 py-3.5 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Emp.</th>
                  <th className="px-6 py-3.5 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Amount</th>
                  <th className="px-6 py-3.5 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-slate-900 divide-y divide-slate-100 dark:divide-slate-800/60">
                {recentPayrolls.map((p, i) => (
                  <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900 dark:text-white">{p.period}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-400">{p.employees}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-900 dark:text-white font-mono">₱{p.amount.toLocaleString()}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20 dark:bg-emerald-500/10 dark:text-emerald-400 dark:ring-emerald-500/20">
                        <CheckCircle className="h-3.5 w-3.5" /> {p.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pending Items */}
        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col">
          <div className="px-6 py-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <h2 className="font-semibold text-slate-900 dark:text-white">Pending Approvals</h2>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-50 text-red-700 ring-1 ring-inset ring-red-600/10 dark:bg-red-500/10 dark:text-red-400 dark:ring-red-500/20">
              {pendingItems.length} items
            </span>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-800 flex-1">
            {pendingItems.map((item, i) => (
              <div key={i} className="px-6 py-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                <div className="flex items-center gap-4">
                  <div className={`h-2.5 w-2.5 rounded-full flex-shrink-0 ${item.urgency === "high" ? "bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.6)]" : "bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.6)]"}`} />
                  <div>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">{item.name}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{item.type} <span className="mx-1 text-slate-300 dark:text-slate-600">•</span> {item.detail}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="text-xs px-3 py-1.5 bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/30 rounded-md font-medium hover:bg-emerald-100 dark:hover:bg-emerald-500/20 transition-colors">
                    Approve
                  </button>
                  <button className="text-xs px-3 py-1.5 bg-white text-slate-700 dark:bg-slate-800 dark:text-slate-300 border border-slate-300 dark:border-slate-700 rounded-md font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                    Review
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Employee Dashboard ─────────────────────────────────────────── */
function EmployeeDashboard() {
  const weekAttendance = [
    { day: "Mon", date: "Mar 24", timeIn: "8:01 AM", timeOut: "5:02 PM", hours: "9:01", status: "complete" },
    { day: "Tue", date: "Mar 25", timeIn: "8:15 AM", timeOut: "5:00 PM", hours: "8:45", status: "late" },
    { day: "Wed", date: "Mar 26", timeIn: "7:58 AM", timeOut: "5:01 PM", hours: "9:03", status: "complete" },
    { day: "Thu", date: "Mar 27", timeIn: "8:02 AM", timeOut: "—", hours: "—", status: "ongoing" },
    { day: "Fri", date: "Mar 28", timeIn: "—", timeOut: "—", hours: "—", status: "upcoming" },
  ];

  const leaveBalance = [
    { type: "Vacation Leave", used: 3, total: 15, color: "bg-blue-500" },
    { type: "Sick Leave", used: 2, total: 10, color: "bg-emerald-500" },
    { type: "Emergency Leave", used: 0, total: 3, color: "bg-orange-500" },
  ];

  const statusColor: Record<string, string> = {
    complete: "text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10",
    late: "text-orange-700 dark:text-orange-400 bg-orange-50 dark:bg-orange-500/10",
    ongoing: "text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-500/10",
    upcoming: "text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800",
  };

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">My Workspace</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Thursday, March 27, 2026</p>
      </div>

      {/* Clock status + Quick stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <div className="sm:col-span-2 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-xl p-6 text-white shadow-md shadow-emerald-600/20 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 -mt-4 -mr-4 h-32 w-32 bg-white opacity-10 rounded-full blur-2xl pointer-events-none"></div>
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
                <Timer className="h-5 w-5 text-white" />
              </div>
              <span className="text-emerald-50 text-sm font-medium tracking-wide">Today's Status</span>
            </div>
            <p className="text-3xl font-bold tracking-tight">Clocked In</p>
            <p className="text-emerald-100 text-sm mt-1.5 font-medium">Time In: 8:02 AM <span className="mx-1.5 opacity-50">•</span> Duration: 3h 24m</p>
          </div>
          <div className="mt-6 flex items-center gap-3">
            <button className="px-5 py-2.5 bg-white text-emerald-700 hover:bg-emerald-50 rounded-lg text-sm font-semibold transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-emerald-600">
              Clock Out
            </button>
            <button className="px-5 py-2.5 bg-emerald-800/40 hover:bg-emerald-800/60 backdrop-blur-sm rounded-lg text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-emerald-600">
              Take Break
            </button>
          </div>
        </div>
        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Hours This Month</p>
              <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">142.5<span className="text-xl text-slate-500 font-medium">h</span></p>
            </div>
            <div className="bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400 rounded-lg p-2.5">
              <Clock className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4">
            <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-1.5 mb-1.5">
              <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: '81%' }}></div>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">81% of 176 expected hours</p>
          </div>
        </div>
        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Latest Payslip</p>
              <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">₱24,380</p>
            </div>
            <div className="bg-purple-50 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400 rounded-lg p-2.5">
              <FileCheck className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4 flex justify-between items-center text-xs text-slate-500 dark:text-slate-400">
            <span>Mar 1–15, 2026</span>
            <button className="font-medium text-purple-600 hover:text-purple-700 dark:text-purple-400">View</button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
        {/* This Week's Attendance */}
        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col">
          <div className="px-6 py-5 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center">
            <h2 className="font-semibold text-slate-900 dark:text-white">This Week's Attendance</h2>
            <button className="text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300">View DTR</button>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-800 flex-1">
            {weekAttendance.map((d) => (
              <div key={d.day} className="px-6 py-4 flex items-center justify-between text-sm group hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-12 text-center">
                    <span className="block font-semibold text-slate-900 dark:text-white">{d.day}</span>
                    <span className="block text-slate-400 dark:text-slate-500 text-[10px] uppercase tracking-wider">{d.date.split(' ')[1]}</span>
                  </div>
                  <div className="w-px h-8 bg-slate-200 dark:bg-slate-700 mx-2"></div>
                  <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400 font-medium">
                    <span>{d.timeIn}</span>
                    <span className="text-slate-300 dark:text-slate-600">→</span>
                    <span>{d.timeOut}</span>
                  </div>
                </div>
                <div>
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold ${statusColor[d.status]}`}>
                    {d.status === "complete" ? d.hours
                      : d.status === "late" ? `${d.hours} (Late)`
                      : d.status === "ongoing" ? "In progress"
                      : "—"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Leave Balance */}
        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col">
          <div className="px-6 py-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <h2 className="font-semibold text-slate-900 dark:text-white">Leave Balance</h2>
            <button className="text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300">Apply for Leave</button>
          </div>
          <div className="p-6 space-y-6 flex-1">
            {leaveBalance.map((l) => (
              <div key={l.type}>
                <div className="flex justify-between text-sm mb-2.5">
                  <span className="font-medium text-slate-700 dark:text-slate-300">{l.type}</span>
                  <span className="text-slate-900 dark:text-white font-bold">{l.total - l.used} <span className="text-slate-400 dark:text-slate-500 font-medium">/ {l.total} days</span></span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2.5 overflow-hidden">
                  <div
                    className={`${l.color} h-full rounded-full transition-all duration-500`}
                    style={{ width: `${((l.total - l.used) / l.total) * 100}%` }}
                  />
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 font-medium">{l.used} days used</p>
              </div>
            ))}
          </div>
          <div className="px-6 pb-6">
            <div className="bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-800/30 rounded-xl p-4 flex items-start gap-3">
              <Calendar className="h-5 w-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-blue-900 dark:text-blue-300">Next Payroll Period</p>
                <p className="text-xs text-blue-700 dark:text-blue-400 mt-1 leading-relaxed">
                  March 16–31, 2026<br />
                  <span className="opacity-75">Pay date: March 31, 2026</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Main Export ────────────────────────────────────────────────── */
export function Dashboard() {
  const { role } = useUserRole();
  const effectiveRole = role ?? "hr";
  if (effectiveRole === "super-admin") return <SuperAdminDashboard />;
  if (effectiveRole === "employee") return <EmployeeDashboard />;
  return <HRDashboard />;
}
