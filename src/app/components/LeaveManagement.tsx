import { useApp } from "../contexts/AppContext";
import { CheckCircle, XCircle, Eye, Calendar, Clock, Users, Edit2, X } from "lucide-react";
import { useState } from "react";

type LeaveStatus = "Pending" | "Approved" | "Rejected";

interface EmployeeLeaveCredits {
  employeeId: string;
  employeeName: string;
  department: string;
  sickLeave: number;
  vacationLeave: number;
  emergencyLeave: number;
}

const leaveTypeColors: Record<string, string> = {
  "Sick Leave": "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400",
  "Vacation Leave": "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400",
  "Emergency Leave": "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400",
};
const statusColors: Record<LeaveStatus, string> = {
  Pending: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-400",
  Approved: "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400",
  Rejected: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400",
};

const initialLeaveCredits: EmployeeLeaveCredits[] = [
  { employeeId: "EMP001", employeeName: "Maria Santos", department: "HR", sickLeave: 15, vacationLeave: 10, emergencyLeave: 5 },
  { employeeId: "EMP002", employeeName: "Juan Dela Cruz", department: "Engineering", sickLeave: 15, vacationLeave: 10, emergencyLeave: 5 },
  { employeeId: "EMP003", employeeName: "Pedro Garcia", department: "Sales", sickLeave: 13, vacationLeave: 8, emergencyLeave: 5 },
  { employeeId: "EMP004", employeeName: "Rosa Lim", department: "Finance", sickLeave: 15, vacationLeave: 6, emergencyLeave: 5 },
  { employeeId: "EMP005", employeeName: "Luis Tan", department: "Operations", sickLeave: 14, vacationLeave: 10, emergencyLeave: 4 },
  { employeeId: "EMP006", employeeName: "Celia Santos", department: "Marketing", sickLeave: 15, vacationLeave: 10, emergencyLeave: 5 },
];

export function LeaveManagement() {
  const { leaveApps: apps, updateLeaveStatus } = useApp();
  const [activeTab, setActiveTab] = useState<"all" | LeaveStatus | "credits">("Pending");
  const [selected, setSelected] = useState<string | null>(null);
  const [leaveCredits, setLeaveCredits] = useState(initialLeaveCredits);
  const [showEditCreditsModal, setShowEditCreditsModal] = useState(false);
  const [editingCredits, setEditingCredits] = useState<EmployeeLeaveCredits | null>(null);
  const [creditsFormData, setCreditsFormData] = useState({
    sickLeave: "",
    vacationLeave: "",
    emergencyLeave: "",
  });

  const filtered = activeTab === "all" ? apps : activeTab === "credits" ? [] : apps.filter((a) => a.status === activeTab);
  const counts = {
    Pending: apps.filter((a) => a.status === "Pending").length,
    Approved: apps.filter((a) => a.status === "Approved").length,
    Rejected: apps.filter((a) => a.status === "Rejected").length,
  };

  const handleDecision = (id: string, decision: "Approved" | "Rejected") => {
    updateLeaveStatus(id, decision);
    setSelected(null);
  };

  const handleEditCredits = (employee: EmployeeLeaveCredits) => {
    setEditingCredits(employee);
    setCreditsFormData({
      sickLeave: employee.sickLeave.toString(),
      vacationLeave: employee.vacationLeave.toString(),
      emergencyLeave: employee.emergencyLeave.toString(),
    });
    setShowEditCreditsModal(true);
  };

  const handleSaveCredits = () => {
    if (editingCredits) {
      setLeaveCredits((prev) =>
        prev.map((emp) =>
          emp.employeeId === editingCredits.employeeId
            ? {
                ...emp,
                sickLeave: parseInt(creditsFormData.sickLeave) || 0,
                vacationLeave: parseInt(creditsFormData.vacationLeave) || 0,
                emergencyLeave: parseInt(creditsFormData.emergencyLeave) || 0,
              }
            : emp
        )
      );
    }
    setShowEditCreditsModal(false);
    setEditingCredits(null);
  };

  const tabs: { key: "all" | LeaveStatus | "credits"; label: string; count?: number }[] = [
    { key: "Pending", label: "Pending", count: counts.Pending },
    { key: "Approved", label: "Approved", count: counts.Approved },
    { key: "Rejected", label: "Rejected", count: counts.Rejected },
    { key: "all", label: "All Applications" },
    { key: "credits", label: "Leave Credits" },
  ];

  return (
    <div className="py-6 px-4 sm:px-6 lg:px-8">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">Leave Management</h1>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Review, approve, or reject employee leave applications and manage leave balances</p>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 dark:border-gray-700 mb-5">
        <nav className="flex gap-0">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setActiveTab(t.key)}
              className={`flex items-center gap-2 px-5 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === t.key
                  ? "border-blue-500 text-blue-600 dark:text-blue-400"
                  : "border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
              }`}
            >
              {t.label}
              {t.count !== undefined && (
                <span className={`text-xs px-1.5 py-0.5 rounded-full font-medium ${
                  t.key === "Pending" ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-400"
                    : t.key === "Approved" ? "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400"
                    : "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400"
                }`}>
                  {t.count}
                </span>
              )}
            </button>
          ))}
        </nav>
      </div>

      {/* Leave Credits Table */}
      {activeTab === "credits" && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-100 dark:divide-gray-700">
              <thead className="bg-gray-50 dark:bg-gray-700/50">
                <tr>
                  {["Employee", "Department", "Sick Leave", "Vacation Leave", "Emergency Leave", "Actions"].map((h) => (
                    <th key={h} className="px-5 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                {leaveCredits.map((emp) => (
                  <tr key={emp.employeeId} className="hover:bg-gray-50 dark:hover:bg-gray-700/30">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-sm">
                          {emp.employeeName.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900 dark:text-white">{emp.employeeName}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">{emp.employeeId}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-sm text-gray-700 dark:text-gray-300">{emp.department}</td>
                    <td className="px-5 py-4 text-sm font-medium text-gray-900 dark:text-white">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400">
                        {emp.sickLeave} days
                      </span>
                    </td>
                    <td className="px-5 py-4 text-sm font-medium text-gray-900 dark:text-white">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400">
                        {emp.vacationLeave} days
                      </span>
                    </td>
                    <td className="px-5 py-4 text-sm font-medium text-gray-900 dark:text-white">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400">
                        {emp.emergencyLeave} days
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <button
                        onClick={() => handleEditCredits(emp)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-md text-xs font-medium"
                      >
                        <Edit2 className="h-3.5 w-3.5" /> Edit
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Cards */}
      {activeTab !== "credits" && (
        <div className="space-y-3">
        {filtered.map((app) => (
          <div
            key={app.id}
            className={`bg-white dark:bg-gray-800 rounded-lg border shadow-sm transition-all ${
              selected === app.id
                ? "border-blue-400 dark:border-blue-500 shadow-md"
                : "border-gray-200 dark:border-gray-700"
            }`}
          >
            <div className="p-5">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                    {app.employee.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">{app.employee}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{app.dept} · Filed: {app.filed}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${leaveTypeColors[app.type] || "bg-gray-100 text-gray-600"}`}>
                        {app.type}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                        <Calendar className="h-3 w-3" /> {app.from} → {app.to}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                        <Clock className="h-3 w-3" /> {app.days} day{app.days > 1 ? "s" : ""}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 italic">"{app.reason}"</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusColors[app.status]}`}>
                    {app.status}
                  </span>
                  <button
                    onClick={() => setSelected(selected === app.id ? null : app.id)}
                    className="p-1.5 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md"
                  >
                    <Eye className="h-4 w-4" />
                  </button>
                  {app.status === "Pending" && (
                    <>
                      <button
                        onClick={() => handleDecision(app.id, "Approved")}
                        className="inline-flex items-center gap-1 px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white rounded-md text-xs font-medium"
                      >
                        <CheckCircle className="h-3.5 w-3.5" /> Approve
                      </button>
                      <button
                        onClick={() => handleDecision(app.id, "Rejected")}
                        className="inline-flex items-center gap-1 px-3 py-1.5 bg-red-100 hover:bg-red-200 text-red-700 dark:bg-red-900/40 dark:hover:bg-red-900/60 dark:text-red-400 rounded-md text-xs font-medium"
                      >
                        <XCircle className="h-3.5 w-3.5" /> Reject
                      </button>
                    </>
                  )}
                </div>
              </div>

              {selected === app.id && (
                <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700 grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                  <div><p className="text-xs text-gray-500 dark:text-gray-400">Application ID</p><p className="font-mono font-medium text-gray-900 dark:text-white">{app.id}</p></div>
                  <div><p className="text-xs text-gray-500 dark:text-gray-400">Leave Type</p><p className="font-medium text-gray-900 dark:text-white">{app.type}</p></div>
                  <div><p className="text-xs text-gray-500 dark:text-gray-400">Duration</p><p className="font-medium text-gray-900 dark:text-white">{app.days} working day{app.days > 1 ? "s" : ""}</p></div>
                  <div><p className="text-xs text-gray-500 dark:text-gray-400">Department</p><p className="font-medium text-gray-900 dark:text-white">{app.dept}</p></div>
                </div>
              )}
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="text-center py-12 text-gray-500 dark:text-gray-400">
            No {activeTab === "all" ? "" : activeTab.toLowerCase()} leave applications found.
          </div>
        )}
        </div>
      )}

      {/* Edit Leave Credits Modal */}
      {showEditCreditsModal && editingCredits && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full">
            <div className="border-b border-gray-200 dark:border-gray-700 px-6 py-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Edit Leave Credits</h2>
              <button
                onClick={() => setShowEditCreditsModal(false)}
                className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md"
              >
                <X className="h-5 w-5 text-gray-500 dark:text-gray-400" />
              </button>
            </div>

            <div className="p-6">
              <div className="mb-4 flex items-center gap-3 pb-4 border-b border-gray-200 dark:border-gray-700">
                <div className="h-10 w-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-sm">
                  {editingCredits.employeeName.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                </div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">{editingCredits.employeeName}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{editingCredits.department}</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Sick Leave (days)
                  </label>
                  <input
                    type="number"
                    value={creditsFormData.sickLeave}
                    onChange={(e) => setCreditsFormData({ ...creditsFormData, sickLeave: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
                    min="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Vacation Leave (days)
                  </label>
                  <input
                    type="number"
                    value={creditsFormData.vacationLeave}
                    onChange={(e) => setCreditsFormData({ ...creditsFormData, vacationLeave: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
                    min="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Emergency Leave (days)
                  </label>
                  <input
                    type="number"
                    value={creditsFormData.emergencyLeave}
                    onChange={(e) => setCreditsFormData({ ...creditsFormData, emergencyLeave: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
                    min="0"
                  />
                </div>
              </div>
            </div>

            <div className="bg-gray-50 dark:bg-gray-700/50 border-t border-gray-200 dark:border-gray-700 px-6 py-4 flex justify-end gap-3">
              <button
                onClick={() => setShowEditCreditsModal(false)}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-600"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveCredits}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
