import { Clock, CheckCircle, AlertTriangle, XCircle, Pencil, Calendar } from "lucide-react";

const periods = ["March 16–31, 2026", "March 1–15, 2026", "February 16–28, 2026"];

import { useState } from "react";

const myDTR = [
  { date: "2026-03-16", day: "Mon", timeIn: "07:58", timeOut: "17:02", hours: 9.07, status: "Complete" as const },
  { date: "2026-03-17", day: "Tue", timeIn: "08:15", timeOut: "17:00", hours: 8.75, status: "Late" as const },
  { date: "2026-03-18", day: "Wed", timeIn: "08:01", timeOut: "17:03", hours: 9.03, status: "Complete" as const },
  { date: "2026-03-19", day: "Thu", timeIn: "08:00", timeOut: "16:45", hours: 8.75, status: "Undertime" as const },
  { date: "2026-03-20", day: "Fri", timeIn: "—", timeOut: "—", hours: 0, status: "Absent" as const },
  { date: "2026-03-23", day: "Mon", timeIn: "07:55", timeOut: "17:05", hours: 9.17, status: "Complete" as const },
  { date: "2026-03-24", day: "Tue", timeIn: "08:02", timeOut: "17:00", hours: 8.97, status: "Complete" as const },
  { date: "2026-03-25", day: "Wed", timeIn: "08:20", timeOut: "17:01", hours: 8.68, status: "Late" as const },
  { date: "2026-03-26", day: "Thu", timeIn: "08:00", timeOut: "17:00", hours: 9.0, status: "Complete" as const },
  { date: "2026-03-27", day: "Fri", timeIn: "08:02", timeOut: "—", hours: 0, status: "Complete" as const },
];

type Status = "Complete" | "Late" | "Absent" | "Undertime";

const statusConfig: Record<Status, { color: string; icon: React.ElementType }> = {
  Complete: { color: "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400", icon: CheckCircle },
  Late: { color: "bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-400", icon: Clock },
  Absent: { color: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400", icon: XCircle },
  Undertime: { color: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-400", icon: AlertTriangle },
};

export function DTRViewing() {
  const [period, setPeriod] = useState(periods[0]);
  const [correction, setCorrection] = useState<string | null>(null);

  const totalHours = myDTR.filter((r) => r.status === "Complete").reduce((s, r) => s + r.hours, 0);
  const late = myDTR.filter((r) => r.status === "Late").length;
  const absent = myDTR.filter((r) => r.status === "Absent").length;
  const undertime = myDTR.filter((r) => r.status === "Undertime").length;

  return (
    <div className="py-6 px-4 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">My DTR</h1>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">View your daily time record, attendance flags, and time-in/out logs</p>
        </div>
        <select
          value={period} onChange={(e) => setPeriod(e.target.value)}
          className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-1 focus:ring-green-500"
        >
          {periods.map((p) => <option key={p} value={p}>{p}</option>)}
        </select>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-5">
        {[
          { label: "Total Hours Rendered", value: `${totalHours.toFixed(1)} hrs`, color: "text-gray-900 dark:text-white" },
          { label: "Days Late", value: late, color: "text-orange-600 dark:text-orange-400" },
          { label: "Days Absent", value: absent, color: "text-red-600 dark:text-red-400" },
          { label: "Undertime Days", value: undertime, color: "text-yellow-600 dark:text-yellow-400" },
        ].map((s) => (
          <div key={s.label} className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
            <p className="text-xs text-gray-500 dark:text-gray-400">{s.label}</p>
            <p className={`text-xl font-semibold mt-1 ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* DTR Table */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
          <h2 className="font-medium text-gray-900 dark:text-white">Daily Time Record — {period}</h2>
          <span className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {myDTR.length} working days</span>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-100 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-700/50">
              <tr>
                {["Date", "Day", "Time In", "Time Out", "Total Hours", "Status", "Action"].map((h) => (
                  <th key={h} className="px-5 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
              {myDTR.map((r, i) => {
                const cfg = statusConfig[r.status];
                return (
                  <tr key={i} className={`hover:bg-gray-50 dark:hover:bg-gray-700/30 ${r.status !== "Complete" ? "bg-orange-50/20 dark:bg-orange-900/5" : ""}`}>
                    <td className="px-5 py-3 text-sm font-medium text-gray-900 dark:text-white">{r.date}</td>
                    <td className="px-5 py-3 text-sm text-gray-500 dark:text-gray-400">{r.day}</td>
                    <td className="px-5 py-3 text-sm font-mono text-gray-900 dark:text-white">{r.timeIn}</td>
                    <td className="px-5 py-3 text-sm font-mono text-gray-900 dark:text-white">{r.timeOut}</td>
                    <td className="px-5 py-3 text-sm text-gray-900 dark:text-white">{r.hours > 0 ? `${r.hours.toFixed(2)}h` : "—"}</td>
                    <td className="px-5 py-3">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${cfg.color}`}>
                        <cfg.icon className="h-3 w-3" /> {r.status}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      {r.status !== "Complete" && (
                        <button
                          onClick={() => setCorrection(correction === r.date ? null : r.date)}
                          className="inline-flex items-center gap-1 text-xs text-green-600 dark:text-green-400 hover:underline"
                        >
                          <Pencil className="h-3 w-3" /> Request Correction
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {correction && (
          <div className="px-5 py-4 border-t border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-900/20">
            <p className="text-sm font-medium text-blue-800 dark:text-blue-300 mb-2">Requesting correction for {correction}</p>
            <div className="flex gap-3">
              <input
                type="text" placeholder="Correct time (e.g. 08:00 AM)"
                className="flex-1 px-3 py-1.5 border border-blue-300 dark:border-blue-700 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
              />
              <input
                type="text" placeholder="Reason for correction"
                className="flex-1 px-3 py-1.5 border border-blue-300 dark:border-blue-700 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
              />
              <button className="px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white rounded-md text-sm font-medium">Submit</button>
              <button onClick={() => setCorrection(null)} className="px-3 py-1.5 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-md text-sm">Cancel</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
