import { useApp } from "../contexts/AppContext";
import { CalendarPlus, CheckCircle, XCircle, Clock, AlertCircle } from "lucide-react";
import { useState } from "react";

type LeaveStatus = "Pending" | "Approved" | "Rejected";

const leaveBalance = [
  { type: "Vacation Leave", remaining: 12, used: 3, total: 15, color: "bg-green-500", ring: "ring-green-500" },
  { type: "Sick Leave", remaining: 8, used: 2, total: 10, color: "bg-blue-500", ring: "ring-blue-500" },
  { type: "Emergency Leave", remaining: 3, used: 0, total: 3, color: "bg-orange-500", ring: "ring-orange-500" },
];

const statusConfig: Record<LeaveStatus, { color: string; icon: React.ElementType }> = {
  Pending: { color: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-400", icon: Clock },
  Approved: { color: "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400", icon: CheckCircle },
  Rejected: { color: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400", icon: XCircle },
};

export function LeaveApplication() {
  const { leaveApps, addLeaveApp } = useApp();
  const [leaveType, setLeaveType] = useState("Vacation Leave");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [reason, setReason] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const computedDays = fromDate && toDate
    ? Math.max(0, Math.floor((new Date(toDate).getTime() - new Date(fromDate).getTime()) / 86400000) + 1)
    : 0;

  const selectedBalance = leaveBalance.find((l) => l.type === leaveType);
  const hasBalance = selectedBalance ? computedDays <= selectedBalance.remaining : true;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hasBalance) return;
    addLeaveApp({
      employee: "Maria Santos", // Mocked current user
      dept: "HR",
      type: leaveType,
      from: fromDate,
      to: toDate,
      days: computedDays,
      reason,
    });
    setSubmitted(true);
    setFromDate(""); setToDate(""); setReason("");
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <div className="py-6 px-4 sm:px-6 lg:px-8">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">Leave Application</h1>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">File leave requests, view your leave balance, and track application status</p>
      </div>

      {submitted && (
        <div className="mb-5 flex items-center gap-3 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800/50 rounded-lg">
          <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400 flex-shrink-0" />
          <div>
            <p className="text-sm font-medium text-green-800 dark:text-green-300">Leave Application Submitted</p>
            <p className="text-xs text-green-700 dark:text-green-400">HR has been notified. Your application is now "Pending" review.</p>
          </div>
        </div>
      )}

      {/* Leave Balance */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        {leaveBalance.map((lb) => (
          <div key={lb.type} className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
            <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-3">{lb.type}</p>
            <div className="flex items-center gap-4">
              <div className={`h-14 w-14 rounded-full border-4 ${lb.ring} flex items-center justify-center flex-shrink-0`}>
                <span className="text-xl font-bold text-gray-900 dark:text-white">{lb.remaining}</span>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">{lb.remaining} / {lb.total} days</p>
                <p className="text-xs text-gray-400 dark:text-gray-500">{lb.used} used</p>
                <div className="mt-1 w-24 bg-gray-100 dark:bg-gray-700 rounded-full h-1.5">
                  <div className={`${lb.color} h-1.5 rounded-full`} style={{ width: `${(lb.remaining / lb.total) * 100}%` }} />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Application Form */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-5">
          <h2 className="font-medium text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <CalendarPlus className="h-4 w-4 text-green-600 dark:text-green-400" /> File a Leave Application
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Leave Type</label>
              <select
                value={leaveType} onChange={(e) => setLeaveType(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-1 focus:ring-green-500"
              >
                <option>Vacation Leave</option>
                <option>Sick Leave</option>
                <option>Emergency Leave</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">From Date</label>
                <input type="date" required value={fromDate} onChange={(e) => setFromDate(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-1 focus:ring-green-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">To Date</label>
                <input type="date" required value={toDate} onChange={(e) => setToDate(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-1 focus:ring-green-500" />
              </div>
            </div>

            {computedDays > 0 && (
              <div className={`flex items-center gap-2 p-3 rounded-lg border text-sm ${
                hasBalance
                  ? "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800/50 text-green-700 dark:text-green-400"
                  : "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800/50 text-red-700 dark:text-red-400"
              }`}>
                {hasBalance ? <CheckCircle className="h-4 w-4 flex-shrink-0" /> : <AlertCircle className="h-4 w-4 flex-shrink-0" />}
                {computedDays} day{computedDays > 1 ? "s" : ""} requested
                {!hasBalance && ` — Insufficient balance (${selectedBalance?.remaining} remaining)`}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Reason</label>
              <textarea required rows={3} value={reason} onChange={(e) => setReason(e.target.value)}
                placeholder="Briefly describe the reason for your leave..."
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-1 focus:ring-green-500 resize-none"
              />
            </div>

            <button type="submit" disabled={!hasBalance || computedDays === 0}
              className="w-full py-2.5 bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white rounded-lg text-sm font-medium transition-colors">
              Submit Leave Application
            </button>
          </form>
        </div>

        {/* Leave History */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="px-5 py-4 border-b border-gray-200 dark:border-gray-700">
            <h2 className="font-medium text-gray-900 dark:text-white">My Leave History</h2>
          </div>
          <div className="divide-y divide-gray-100 dark:divide-gray-700">
            {leaveApps.filter(a => a.employee === "Maria Santos").map((h) => {
              const cfg = statusConfig[h.status] || statusConfig.Pending;
              return (
                <div key={h.id} className="px-5 py-4">
                  <div className="flex items-start justify-between mb-1.5">
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{h.type}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{h.from} → {h.to} · {h.days} day{h.days > 1 ? "s" : ""}</p>
                    </div>
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${cfg.color}`}>
                      <cfg.icon className="h-3 w-3" /> {h.status}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 italic">"{h.reason}"</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
