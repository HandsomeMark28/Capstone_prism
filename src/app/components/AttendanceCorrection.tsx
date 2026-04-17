import { Pencil, CheckCircle, XCircle, Clock, AlertCircle } from "lucide-react";
import { useState } from "react";

type ReqStatus = "Pending" | "Approved" | "Rejected";

interface CorrectionReq {
  id: string; date: string; issue: string; originalTime: string;
  requestedTime: string; reason: string; status: ReqStatus; submitted: string;
}

const myRequests: CorrectionReq[] = [
  { id: "CR001", date: "2026-03-20", issue: "Missing Time-In", originalTime: "—", requestedTime: "08:00 AM", reason: "Biometric device malfunction in the morning", status: "Pending", submitted: "2026-03-27" },
  { id: "CR002", date: "2026-03-17", issue: "Incorrect Time-Out", originalTime: "04:45 PM", requestedTime: "05:00 PM", reason: "Device recorded wrong clock-out time", status: "Approved", submitted: "2026-03-18" },
  { id: "CR003", date: "2026-03-10", issue: "Missing Time-Out", originalTime: "—", requestedTime: "05:01 PM", reason: "Forgot to clock out — was attending a meeting", status: "Rejected", submitted: "2026-03-11" },
];

const dtrEntries = [
  { date: "2026-03-27", day: "Fri", timeIn: "08:02", timeOut: "—", status: "Complete" },
  { date: "2026-03-20", day: "Fri", timeIn: "—", timeOut: "—", status: "Absent" },
  { date: "2026-03-19", day: "Thu", timeIn: "08:00", timeOut: "16:45", status: "Undertime" },
  { date: "2026-03-17", day: "Tue", timeIn: "08:15", timeOut: "17:00", status: "Late" },
];

const statusColors: Record<ReqStatus, string> = {
  Pending: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-400",
  Approved: "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400",
  Rejected: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400",
};
const statusIcons: Record<ReqStatus, React.ElementType> = {
  Pending: Clock, Approved: CheckCircle, Rejected: XCircle,
};

export function AttendanceCorrection() {
  const [selectedEntry, setSelectedEntry] = useState("");
  const [correctedTime, setCorrectedTime] = useState("");
  const [reason, setReason] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setSelectedEntry(""); setCorrectedTime(""); setReason("");
    setTimeout(() => setSubmitted(false), 4000);
  };

  const issueEntries = dtrEntries.filter((e) => e.status !== "Complete");

  return (
    <div className="py-6 px-4 sm:px-6 lg:px-8">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">Attendance Correction</h1>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
          Submit correction requests for attendance record errors. All requests require HR approval.
        </p>
      </div>

      {submitted && (
        <div className="mb-5 flex items-center gap-3 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800/50 rounded-lg">
          <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400 flex-shrink-0" />
          <div>
            <p className="text-sm font-medium text-green-800 dark:text-green-300">Correction Request Submitted</p>
            <p className="text-xs text-green-700 dark:text-green-400">HR has been notified. Your request status is now "Pending".</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Submission Form */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-5">
          <h2 className="font-medium text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <Pencil className="h-4 w-4 text-green-600 dark:text-green-400" /> New Correction Request
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Select DTR Entry with Error</label>
              <select
                required value={selectedEntry} onChange={(e) => setSelectedEntry(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-1 focus:ring-green-500"
              >
                <option value="">— Select a date —</option>
                {issueEntries.map((e) => (
                  <option key={e.date} value={e.date}>
                    {e.date} ({e.day}) — {e.status}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Correct Time</label>
              <input
                type="time" required value={correctedTime} onChange={(e) => setCorrectedTime(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-1 focus:ring-green-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Reason for Correction</label>
              <textarea
                required rows={3} value={reason} onChange={(e) => setReason(e.target.value)}
                placeholder="Describe why this correction is needed..."
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-1 focus:ring-green-500 resize-none"
              />
            </div>

            <div className="flex items-start gap-2 p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800/50 rounded-lg">
              <AlertCircle className="h-4 w-4 text-yellow-600 dark:text-yellow-400 flex-shrink-0 mt-0.5" />
              <p className="text-xs text-yellow-700 dark:text-yellow-400">Correction requests are subject to HR approval. Once submitted, the request status will be set to "Pending".</p>
            </div>

            <button type="submit" className="w-full py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-medium transition-colors">
              Submit Correction Request
            </button>
          </form>
        </div>

        {/* My Requests History */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="px-5 py-4 border-b border-gray-200 dark:border-gray-700">
            <h2 className="font-medium text-gray-900 dark:text-white">My Correction Requests</h2>
          </div>
          <div className="divide-y divide-gray-100 dark:divide-gray-700">
            {myRequests.map((req) => {
              const Icon = statusIcons[req.status];
              return (
                <div key={req.id} className="px-5 py-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{req.date} — {req.issue}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Submitted: {req.submitted}</p>
                    </div>
                    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${statusColors[req.status]}`}>
                      <Icon className="h-3 w-3" /> {req.status}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-x-4 text-xs text-gray-500 dark:text-gray-400 mt-2">
                    <div>Original: <span className="font-mono text-gray-900 dark:text-white">{req.originalTime}</span></div>
                    <div>Requested: <span className="font-mono text-gray-900 dark:text-white">{req.requestedTime}</span></div>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 italic">"{req.reason}"</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
