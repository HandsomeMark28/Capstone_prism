import { CircleUser, Edit2, Save, CheckCircle, AlertCircle, Lock } from "lucide-react";
import { useState } from "react";

export function Profile() {
  const [editing, setEditing] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [pwForm, setPwForm] = useState(false);

  const [form, setForm] = useState({
    firstName: "Juan", lastName: "Dela Cruz",
    email: "juan.delacruz@prism.ph", phone: "+63 912 345 6789",
    address: "123 Rizal St., Makati City, Metro Manila",
    emergencyContact: "Maria Dela Cruz", emergencyPhone: "+63 917 000 1234",
  });

  const employment = {
    id: "EMP002", department: "Engineering", position: "Senior Developer",
    employmentType: "Regular", startDate: "2023-03-01", supervisor: "Maria Santos",
  };

  const handleSave = () => {
    setSubmitted(true);
    setEditing(false);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <div className="py-6 px-4 sm:px-6 lg:px-8">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">My Profile</h1>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">View and request updates to your personal and employment information</p>
      </div>

      {submitted && (
        <div className="mb-5 flex items-center gap-3 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800/50 rounded-lg">
          <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400 flex-shrink-0" />
          <div>
            <p className="text-sm font-medium text-green-800 dark:text-green-300">Update Request Submitted</p>
            <p className="text-xs text-green-700 dark:text-green-400">HR has been notified of your profile update request. Status: Pending.</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Avatar Card */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 text-center">
            <div className="h-24 w-24 rounded-full bg-green-600 flex items-center justify-center text-white text-3xl font-bold mx-auto mb-4">
              JD
            </div>
            <h2 className="font-semibold text-gray-900 dark:text-white text-lg">Juan Dela Cruz</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">{employment.position}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">{employment.department}</p>
            <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400 text-xs font-semibold">
              <CircleUser className="h-3 w-3" /> Employee
            </div>
          </div>

          {/* Employment Info (read-only) */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-5">
            <h3 className="font-medium text-gray-900 dark:text-white mb-3 text-sm">Employment Information</h3>
            <div className="space-y-2.5">
              {[
                ["Employee ID", employment.id],
                ["Department", employment.department],
                ["Position", employment.position],
                ["Employment Type", employment.employmentType],
                ["Start Date", employment.startDate],
                ["Supervisor", employment.supervisor],
              ].map(([l, v]) => (
                <div key={l} className="flex justify-between text-sm">
                  <span className="text-gray-500 dark:text-gray-400">{l}</span>
                  <span className="font-medium text-gray-900 dark:text-white text-right max-w-xs">{v}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 flex items-start gap-1.5 text-xs text-gray-400 dark:text-gray-500">
              <AlertCircle className="h-3.5 w-3.5 flex-shrink-0 mt-0.5" />
              Employment details can only be changed by HR.
            </div>
          </div>
        </div>

        {/* Personal Info */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="px-5 py-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
              <h2 className="font-medium text-gray-900 dark:text-white">Personal Information</h2>
              {!editing ? (
                <button
                  onClick={() => setEditing(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-md text-xs font-medium hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  <Edit2 className="h-3.5 w-3.5" /> Edit
                </button>
              ) : (
                <div className="flex gap-2">
                  <button onClick={() => setEditing(false)} className="px-3 py-1.5 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-md text-xs font-medium hover:bg-gray-50 dark:hover:bg-gray-700">Cancel</button>
                  <button onClick={handleSave} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white rounded-md text-xs font-medium">
                    <Save className="h-3.5 w-3.5" /> Submit Update Request
                  </button>
                </div>
              )}
            </div>
            <div className="p-5">
              {editing && (
                <div className="mb-4 flex items-start gap-2 p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800/50 rounded-lg">
                  <AlertCircle className="h-4 w-4 text-yellow-600 dark:text-yellow-400 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-yellow-700 dark:text-yellow-400">Profile update requests require HR approval. Changes will be applied once approved.</p>
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { key: "firstName", label: "First Name" },
                  { key: "lastName", label: "Last Name" },
                  { key: "email", label: "Email Address" },
                  { key: "phone", label: "Phone Number" },
                  { key: "emergencyContact", label: "Emergency Contact Name" },
                  { key: "emergencyPhone", label: "Emergency Contact Phone" },
                ].map(({ key, label }) => (
                  <div key={key}>
                    <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">{label}</label>
                    {editing ? (
                      <input
                        value={form[key as keyof typeof form]}
                        onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-1 focus:ring-green-500"
                      />
                    ) : (
                      <p className="text-sm text-gray-900 dark:text-white">{form[key as keyof typeof form]}</p>
                    )}
                  </div>
                ))}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Home Address</label>
                  {editing ? (
                    <input value={form.address} onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-1 focus:ring-green-500" />
                  ) : (
                    <p className="text-sm text-gray-900 dark:text-white">{form.address}</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Change Password */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="px-5 py-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
              <h2 className="font-medium text-gray-900 dark:text-white flex items-center gap-2">
                <Lock className="h-4 w-4 text-gray-400" /> Change Password
              </h2>
              <button onClick={() => setPwForm(!pwForm)} className="text-xs text-green-600 dark:text-green-400 font-medium hover:underline">
                {pwForm ? "Cancel" : "Change"}
              </button>
            </div>
            {pwForm && (
              <div className="p-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {["Current Password", "New Password", "Confirm New Password"].map((l) => (
                  <div key={l}>
                    <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">{l}</label>
                    <input type="password" className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-1 focus:ring-green-500" />
                  </div>
                ))}
                <div className="sm:col-span-3">
                  <button className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-medium">Update Password</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
