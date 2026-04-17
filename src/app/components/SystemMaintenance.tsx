import { RefreshCw, Database, CheckCircle, AlertTriangle, Download } from "lucide-react";
import { useState } from "react";

const maintenanceLog = [
  { date: "2026-03-27 02:00", type: "Data Backup", action: "Automated daily backup", status: "Success", by: "System" },
  { date: "2026-03-26 02:00", type: "Data Backup", action: "Automated daily backup", status: "Success", by: "System" },
  { date: "2026-03-25 02:00", type: "Data Backup", action: "Automated daily backup", status: "Success", by: "Admin One" },
  { date: "2026-03-24 02:00", type: "Data Backup", action: "Automated daily backup", status: "Success", by: "System" },
  { date: "2026-03-23 02:00", type: "Data Backup", action: "Automated daily backup", status: "Success", by: "System" },
  { date: "2026-03-22 03:00", type: "Data Backup", action: "Weekly full backup", status: "Success", by: "System" },
  { date: "2026-03-21 02:00", type: "Data Backup", action: "Automated daily backup", status: "Success", by: "System" },
  { date: "2026-03-20 02:00", type: "Data Backup", action: "Automated daily backup", status: "Success", by: "System" },
  { date: "2026-03-18 03:00", type: "Data Backup", action: "Weekly full backup", status: "Failed", by: "System" },
];

export function SystemMaintenance() {
  const [backupRunning, setBackupRunning] = useState(false);

  const handleBackup = () => {
    setBackupRunning(true);
    setTimeout(() => setBackupRunning(false), 3000);
  };

  return (
    <div className="py-6 px-4 sm:px-6 lg:px-8">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">System Maintenance & Updates</h1>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
          Manage scheduled maintenance, apply system updates, and oversee data backup procedures
        </p>
      </div>

      {/* Status Bar */}
      <div className="mb-6 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800/50 rounded-lg p-4 flex items-center gap-3">
        <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400 flex-shrink-0" />
        <div>
          <p className="text-sm font-medium text-green-800 dark:text-green-300">All Systems Operational</p>
          <p className="text-xs text-green-700 dark:text-green-400">Last checked: March 27, 2026 at 11:30 AM · Uptime: 99.8%</p>
        </div>
      </div>

      {/* Maintenance Cards */}
      <div className="max-w-md mb-8">
        {/* Data Backup */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="px-5 py-4 border-b border-gray-200 dark:border-gray-700 flex items-center gap-2">
            <Database className="h-5 w-5 text-blue-500" />
            <h2 className="font-medium text-gray-900 dark:text-white">Data Backup</h2>
          </div>
          <div className="px-5 py-4 space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600 dark:text-gray-400">Last Backup</span>
              <span className="text-gray-900 dark:text-white">Mar 27, 2026 · 2:00 AM</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600 dark:text-gray-400">Backup Size</span>
              <span className="text-gray-900 dark:text-white">2.4 GB</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600 dark:text-gray-400">Schedule</span>
              <span className="text-gray-900 dark:text-white">Daily at 2:00 AM</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600 dark:text-gray-400">Retention</span>
              <span className="text-gray-900 dark:text-white">30 days</span>
            </div>
            <button
              onClick={handleBackup}
              disabled={backupRunning}
              className="w-full py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-70 text-white rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2"
            >
              {backupRunning ? <><RefreshCw className="h-4 w-4 animate-spin" /> Running…</> : <><Database className="h-4 w-4" /> Run Manual Backup</>}
            </button>
            <button className="w-full py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg text-sm font-medium flex items-center justify-center gap-2 hover:bg-gray-50 dark:hover:bg-gray-700">
              <Download className="h-4 w-4" /> Download Latest Backup
            </button>
          </div>
        </div>
      </div>

      {/* Maintenance Log */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="px-5 py-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="font-medium text-gray-900 dark:text-white">Maintenance Activity Log</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-100 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-700/50">
              <tr>
                {["Date & Time", "Type", "Action", "Status", "Performed By"].map((h) => (
                  <th key={h} className="px-5 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
              {maintenanceLog.map((e, i) => (
                <tr key={i} className="hover:bg-gray-50 dark:hover:bg-gray-700/30">
                  <td className="px-5 py-3 text-sm text-gray-500 dark:text-gray-400 font-mono">{e.date}</td>
                  <td className="px-5 py-3">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400">
                      {e.type}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-sm text-gray-900 dark:text-white">{e.action}</td>
                  <td className="px-5 py-3">
                    {e.status === "Success"
                      ? <span className="flex items-center gap-1 text-green-600 dark:text-green-400 text-xs font-medium"><CheckCircle className="h-3.5 w-3.5" /> Success</span>
                      : <span className="flex items-center gap-1 text-red-600 dark:text-red-400 text-xs font-medium"><AlertTriangle className="h-3.5 w-3.5" /> Failed</span>}
                  </td>
                  <td className="px-5 py-3 text-sm text-gray-600 dark:text-gray-400">{e.by}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
