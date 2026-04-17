import { Search, Download, AlertTriangle, CheckCircle, Filter } from "lucide-react";
import { useState } from "react";

interface AuditEntry {
  id: string; timestamp: string; user: string; role: string;
  action: string; module: string; details: string; flag: boolean;
}

const allLogs: AuditEntry[] = [
  { id: "AUD001", timestamp: "2026-03-27 09:42:15", user: "Maria Santos", role: "HR", action: "Processed Payroll", module: "Payroll Management", details: "Finalized PR-2026-05 for 234 employees", flag: false },
  { id: "AUD002", timestamp: "2026-03-27 09:15:30", user: "Admin Two", role: "Super Admin", action: "Updated SSS Rates", module: "Configurable Rates", details: "Modified SSS bracket for ₱25,000+", flag: false },
  { id: "AUD003", timestamp: "2026-03-27 08:55:00", user: "Admin One", role: "Super Admin", action: "Deactivated User EMP009", module: "User Management", details: "Account EMP009 (James Martinez) deactivated", flag: false },
  { id: "AUD004", timestamp: "2026-03-27 08:30:12", user: "Unknown", role: "—", action: "Failed Login (3 attempts)", module: "Authentication", details: "IP: 192.168.1.45 — Account locked", flag: true },
  { id: "AUD005", timestamp: "2026-03-27 08:12:44", user: "Jose Reyes", role: "HR", action: "Generated Payslips", module: "Payslip Generation", details: "Batch generated 234 payslips for March 1–15", flag: false },
  { id: "AUD006", timestamp: "2026-03-26 17:05:00", user: "Maria Santos", role: "HR", action: "Approved Leave", module: "Leave Management", details: "Approved VL request of Juan Dela Cruz (Apr 1–5)", flag: false },
  { id: "AUD007", timestamp: "2026-03-26 16:45:22", user: "Admin One", role: "Super Admin", action: "Ran System Backup", module: "System Maintenance", details: "Manual backup initiated — 2.4 GB, Success", flag: false },
  { id: "AUD008", timestamp: "2026-03-26 14:30:11", user: "Admin Two", role: "Super Admin", action: "Created User Account", module: "User Management", details: "New HR user: Ana Cruz (USR009)", flag: false },
  { id: "AUD009", timestamp: "2026-03-25 11:22:00", user: "Unknown", role: "—", action: "Unauthorized Access Attempt", module: "Reports", details: "Attempted to access admin reports without permission", flag: true },
  { id: "AUD010", timestamp: "2026-03-25 10:15:33", user: "Jose Reyes", role: "HR", action: "Verified DTR", module: "DTR Management", details: "Finalized DTR for 234 employees — March 16–31", flag: false },
];

const moduleColors: Record<string, string> = {
  "Payroll Management": "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400",
  "Configurable Rates": "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400",
  "User Management": "bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-400",
  "Authentication": "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400",
  "Payslip Generation": "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400",
  "Leave Management": "bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-400",
  "System Maintenance": "bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300",
  "Reports": "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400",
  "DTR Management": "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400",
};

export function AuditLog() {
  const [search, setSearch] = useState("");
  const [filterModule, setFilterModule] = useState("all");
  const [showFlagged, setShowFlagged] = useState(false);

  const modules = ["all", ...Array.from(new Set(allLogs.map((l) => l.module)))];

  const filtered = allLogs.filter((l) => {
    const matchSearch =
      l.user.toLowerCase().includes(search.toLowerCase()) ||
      l.action.toLowerCase().includes(search.toLowerCase()) ||
      l.details.toLowerCase().includes(search.toLowerCase());
    const matchModule = filterModule === "all" || l.module === filterModule;
    const matchFlag = !showFlagged || l.flag;
    return matchSearch && matchModule && matchFlag;
  });

  return (
    <div className="py-6 px-4 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">Audit Log Monitoring</h1>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            Monitor all user activities, data modifications, and administrative actions for security compliance
          </p>
        </div>
        <button className="inline-flex items-center px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-sm font-medium gap-2 transition-colors">
          <Download className="h-4 w-4" /> Export Log
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4 mb-5">
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
          <p className="text-xs text-gray-500 dark:text-gray-400">Total Events Today</p>
          <p className="text-2xl font-semibold text-gray-900 dark:text-white">23</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
          <p className="text-xs text-gray-500 dark:text-gray-400">Active Users</p>
          <p className="text-2xl font-semibold text-gray-900 dark:text-white">8</p>
        </div>
        <div className="bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800/50 p-4">
          <p className="text-xs text-red-600 dark:text-red-400">Flagged Entries</p>
          <p className="text-2xl font-semibold text-red-700 dark:text-red-400">2</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
          <input
            type="text" value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by user, action, or details..."
            className="pl-9 block w-full py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-amber-500 text-sm"
          />
        </div>
        <select
          value={filterModule} onChange={(e) => setFilterModule(e.target.value)}
          className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-1 focus:ring-amber-500"
        >
          {modules.map((m) => (
            <option key={m} value={m}>{m === "all" ? "All Modules" : m}</option>
          ))}
        </select>
        <button
          onClick={() => setShowFlagged(!showFlagged)}
          className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg border text-sm font-medium transition-colors ${
            showFlagged
              ? "bg-red-600 text-white border-red-600"
              : "border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700"
          }`}
        >
          <Filter className="h-4 w-4" /> Flagged Only
        </button>
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-100 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-700/50">
              <tr>
                {["", "Timestamp", "User / Role", "Action", "Module", "Details"].map((h, i) => (
                  <th key={i} className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
              {filtered.map((e) => (
                <tr key={e.id} className={`hover:bg-gray-50 dark:hover:bg-gray-700/30 ${e.flag ? "bg-red-50/50 dark:bg-red-900/10" : ""}`}>
                  <td className="pl-4 py-3 w-8">
                    {e.flag
                      ? <AlertTriangle className="h-4 w-4 text-red-500" />
                      : <CheckCircle className="h-4 w-4 text-green-500" />}
                  </td>
                  <td className="px-4 py-3 text-xs font-mono text-gray-500 dark:text-gray-400 whitespace-nowrap">{e.timestamp}</td>
                  <td className="px-4 py-3">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{e.user}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{e.role}</p>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-800 dark:text-gray-200 font-medium">{e.action}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${moduleColors[e.module] || "bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400"}`}>
                      {e.module}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-gray-600 dark:text-gray-400 max-w-xs truncate">{e.details}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-10 text-gray-500 dark:text-gray-400 text-sm">No audit records found matching your filters.</div>
        )}
      </div>
    </div>
  );
}
