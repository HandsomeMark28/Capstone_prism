import { CheckCircle, AlertTriangle, Clock, XCircle, Eye } from "lucide-react";
import { useState } from "react";

interface DTRRecord {
  date: string; day: string; timeIn: string; timeOut: string;
  hours: number; status: "Complete" | "Late" | "Absent" | "Undertime";
  deduction: number;
}

const employees = [
  "Maria Santos – EMP001", "Juan Dela Cruz – EMP002", "Ana Reyes – EMP003",
  "Pedro Garcia – EMP004", "Rosa Lim – EMP005",
];

const periods = ["March 16–31, 2026", "March 1–15, 2026", "February 16–28, 2026"];

const mockDTR: DTRRecord[] = [
  { date: "2026-03-16", day: "Mon", timeIn: "07:58", timeOut: "17:02", hours: 9.07, status: "Complete", deduction: 0 },
  { date: "2026-03-17", day: "Tue", timeIn: "08:15", timeOut: "17:00", hours: 8.75, status: "Late", deduction: 125 },
  { date: "2026-03-18", day: "Wed", timeIn: "08:01", timeOut: "17:03", hours: 9.03, status: "Complete", deduction: 0 },
  { date: "2026-03-19", day: "Thu", timeIn: "08:00", timeOut: "16:45", hours: 8.75, status: "Undertime", deduction: 62.5 },
  { date: "2026-03-20", day: "Fri", timeIn: "—", timeOut: "—", hours: 0, status: "Absent", deduction: 500 },
  { date: "2026-03-23", day: "Mon", timeIn: "07:55", timeOut: "17:05", hours: 9.17, status: "Complete", deduction: 0 },
  { date: "2026-03-24", day: "Tue", timeIn: "08:02", timeOut: "17:00", hours: 8.97, status: "Complete", deduction: 0 },
  { date: "2026-03-25", day: "Wed", timeIn: "08:20", timeOut: "17:01", hours: 8.68, status: "Late", deduction: 125 },
  { date: "2026-03-26", day: "Thu", timeIn: "08:00", timeOut: "17:00", hours: 9.0, status: "Complete", deduction: 0 },
  { date: "2026-03-27", day: "Fri", timeIn: "08:02", timeOut: "—", hours: 0, status: "Complete", deduction: 0 },
];

const statusColors: Record<DTRRecord["status"], string> = {
  Complete: "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400",
  Late: "bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-400",
  Absent: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400",
  Undertime: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-400",
};
const statusIcons: Record<DTRRecord["status"], React.ElementType> = {
  Complete: CheckCircle, Late: Clock, Absent: XCircle, Undertime: AlertTriangle,
};

const correctionRequests = [
  { employee: "Ana Reyes – EMP003", date: "Mar 20, 2026", issue: "Missing Time-In", requested: "08:00 AM", reason: "Biometric device malfunction", status: "Pending" },
  { employee: "Pedro Garcia – EMP004", date: "Mar 17, 2026", issue: "Wrong Time-Out", requested: "05:00 PM", reason: "Device recorded wrong time", status: "Pending" },
];

export function DTRManagement() {
  const [selectedEmployee, setSelectedEmployee] = useState(employees[0]);
  const [selectedPeriod, setSelectedPeriod] = useState(periods[0]);
  const [finalized, setFinalized] = useState(false);

  const exceptions = mockDTR.filter((r) => r.status !== "Complete");
  const totalDeductions = mockDTR.reduce((sum, r) => sum + r.deduction, 0);

  return (
    <div className="py-6 px-4 sm:px-6 lg:px-8">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">DTR Management</h1>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Monitor, review, and manage employee daily time records and attendance exceptions</p>
      </div>

      {/* Selectors */}
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <select
          value={selectedEmployee} onChange={(e) => setSelectedEmployee(e.target.value)}
          className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
        >
          {employees.map((e) => <option key={e} value={e}>{e}</option>)}
        </select>
        <select
          value={selectedPeriod} onChange={(e) => setSelectedPeriod(e.target.value)}
          className="sm:w-60 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
        >
          {periods.map((p) => <option key={p} value={p}>{p}</option>)}
        </select>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-5">
        {[
          { label: "Total Days", value: mockDTR.length, color: "text-gray-900 dark:text-white" },
          { label: "Exceptions", value: exceptions.length, color: "text-red-600 dark:text-red-400" },
          { label: "Total Deductions", value: `₱${totalDeductions.toLocaleString()}`, color: "text-orange-600 dark:text-orange-400" },
          { label: "Correction Requests", value: correctionRequests.length, color: "text-blue-600 dark:text-blue-400" },
        ].map((s) => (
          <div key={s.label} className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
            <p className="text-xs text-gray-500 dark:text-gray-400">{s.label}</p>
            <p className={`text-xl font-semibold mt-1 ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* DTR Table */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 mb-5">
        <div className="px-5 py-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
          <h2 className="font-medium text-gray-900 dark:text-white">DTR Records — {selectedPeriod}</h2>
          <div className="flex items-center gap-2">
            {exceptions.length > 0 && (
              <span className="text-xs font-medium text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/50 px-2.5 py-1 rounded-full">
                {exceptions.length} exception{exceptions.length > 1 ? "s" : ""} detected
              </span>
            )}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-100 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-700/50">
              <tr>
                {["Date", "Day", "Time In", "Time Out", "Hours", "Status", "Deduction"].map((h) => (
                  <th key={h} className="px-5 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
              {mockDTR.map((r, i) => {
                const Icon = statusIcons[r.status];
                return (
                  <tr key={i} className={`hover:bg-gray-50 dark:hover:bg-gray-700/30 ${r.status !== "Complete" ? "bg-red-50/30 dark:bg-red-900/5" : ""}`}>
                    <td className="px-5 py-3 text-sm text-gray-900 dark:text-white font-medium">{r.date}</td>
                    <td className="px-5 py-3 text-sm text-gray-500 dark:text-gray-400">{r.day}</td>
                    <td className="px-5 py-3 text-sm font-mono text-gray-900 dark:text-white">{r.timeIn}</td>
                    <td className="px-5 py-3 text-sm font-mono text-gray-900 dark:text-white">{r.timeOut}</td>
                    <td className="px-5 py-3 text-sm text-gray-900 dark:text-white">{r.hours > 0 ? `${r.hours.toFixed(2)}h` : "—"}</td>
                    <td className="px-5 py-3">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[r.status]}`}>
                        <Icon className="h-3 w-3" /> {r.status}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-sm font-medium">
                      {r.deduction > 0
                        ? <span className="text-red-600 dark:text-red-400">–₱{r.deduction.toLocaleString()}</span>
                        : <span className="text-gray-400 dark:text-gray-500">—</span>}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="px-5 py-4 border-t border-gray-200 dark:border-gray-700 flex justify-end">
          <button
            onClick={() => setFinalized(!finalized)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              finalized
                ? "bg-green-600 text-white hover:bg-green-700"
                : "bg-blue-600 text-white hover:bg-blue-700"
            }`}
          >
            {finalized ? "✓ DTR Finalized" : "Finalize DTR for Payroll"}
          </button>
        </div>
      </div>

      {/* Correction Requests */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="px-5 py-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
          <h2 className="font-medium text-gray-900 dark:text-white">Pending Correction Requests</h2>
          <span className="text-xs font-medium bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-400 px-2 py-0.5 rounded-full">
            {correctionRequests.length} pending
          </span>
        </div>
        <div className="divide-y divide-gray-100 dark:divide-gray-700">
          {correctionRequests.map((req, i) => (
            <div key={i} className="px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">{req.employee}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                  {req.date} · {req.issue} · Requested: <strong>{req.requested}</strong>
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 italic mt-0.5">"{req.reason}"</p>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-1.5 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md">
                  <Eye className="h-4 w-4" />
                </button>
                <button className="px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white rounded-md text-xs font-medium">Approve</button>
                <button className="px-3 py-1.5 bg-red-100 hover:bg-red-200 text-red-700 dark:bg-red-900/40 dark:hover:bg-red-900/60 dark:text-red-400 rounded-md text-xs font-medium">Reject</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
