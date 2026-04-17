import { Plus, Search, Edit2, Archive, ArchiveRestore, X, DollarSign } from "lucide-react";
import { useState } from "react";

type AllowanceStatus = "active" | "archived";

interface Allowance {
  id: string;
  name: string;
  amount: number;
  type: "fixed" | "percentage";
  appliesTo: "all" | "specific";
  departments?: string[];
  description: string;
  status: AllowanceStatus;
  createdDate: string;
}

interface AllowanceForm {
  name: string;
  amount: string;
  type: "fixed" | "percentage";
  appliesTo: "all" | "specific";
  departments: string[];
  description: string;
}

const allowancesData: Allowance[] = [
  {
    id: "ALW001",
    name: "Transportation Allowance",
    amount: 2000,
    type: "fixed",
    appliesTo: "all",
    description: "Monthly transportation allowance for all employees",
    status: "active",
    createdDate: "2026-01-15",
  },
  {
    id: "ALW002",
    name: "Meal Allowance",
    amount: 1500,
    type: "fixed",
    appliesTo: "all",
    description: "Daily meal allowance",
    status: "active",
    createdDate: "2026-01-15",
  },
  {
    id: "ALW003",
    name: "Communication Allowance",
    amount: 1000,
    type: "fixed",
    appliesTo: "specific",
    departments: ["IT", "Engineering", "Sales"],
    description: "Monthly communication and internet allowance",
    status: "active",
    createdDate: "2026-02-01",
  },
  {
    id: "ALW004",
    name: "Performance Bonus",
    amount: 10,
    type: "percentage",
    appliesTo: "all",
    description: "Quarterly performance-based bonus (% of basic salary)",
    status: "active",
    createdDate: "2026-01-01",
  },
  {
    id: "ALW005",
    name: "Housing Allowance",
    amount: 3000,
    type: "fixed",
    appliesTo: "specific",
    departments: ["Management"],
    description: "Monthly housing assistance",
    status: "active",
    createdDate: "2026-01-15",
  },
  {
    id: "ALW006",
    name: "Old Transportation Rate",
    amount: 1500,
    type: "fixed",
    appliesTo: "all",
    description: "Previous transportation allowance rate",
    status: "archived",
    createdDate: "2025-12-01",
  },
];

export function AllowancesManagement() {
  const [allowances, setAllowances] = useState(allowancesData);
  const [viewMode, setViewMode] = useState<AllowanceStatus>("active");
  const [searchQuery, setSearchQuery] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingAllowance, setEditingAllowance] = useState<Allowance | null>(null);
  const [formData, setFormData] = useState<AllowanceForm>({
    name: "",
    amount: "",
    type: "fixed",
    appliesTo: "all",
    departments: [],
    description: "",
  });

  const filteredAllowances = allowances.filter((allowance) => {
    const matchesStatus = allowance.status === viewMode;
    const matchesSearch =
      allowance.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      allowance.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const activeCount = allowances.filter((a) => a.status === "active").length;
  const archivedCount = allowances.filter((a) => a.status === "archived").length;

  const handleAddAllowance = () => {
    console.log("Adding allowance:", formData);
    setShowAddModal(false);
    resetForm();
  };

  const handleEditClick = (allowance: Allowance) => {
    setEditingAllowance(allowance);
    setFormData({
      name: allowance.name,
      amount: allowance.amount.toString(),
      type: allowance.type,
      appliesTo: allowance.appliesTo,
      departments: allowance.departments || [],
      description: allowance.description,
    });
    setShowEditModal(true);
  };

  const handleSaveEdit = () => {
    console.log("Saving edit:", formData);
    setAllowances((prev) =>
      prev.map((allowance) =>
        allowance.id === editingAllowance?.id
          ? {
              ...allowance,
              name: formData.name,
              amount: parseFloat(formData.amount),
              type: formData.type,
              appliesTo: formData.appliesTo,
              departments: formData.appliesTo === "specific" ? formData.departments : undefined,
              description: formData.description,
            }
          : allowance
      )
    );
    setShowEditModal(false);
    setEditingAllowance(null);
    resetForm();
  };

  const handleArchive = (id: string) => {
    if (confirm("Are you sure you want to archive this allowance?")) {
      setAllowances((prev) =>
        prev.map((allowance) =>
          allowance.id === id ? { ...allowance, status: "archived" as AllowanceStatus } : allowance
        )
      );
    }
  };

  const handleRestore = (id: string) => {
    setAllowances((prev) =>
      prev.map((allowance) =>
        allowance.id === id ? { ...allowance, status: "active" as AllowanceStatus } : allowance
      )
    );
  };

  const resetForm = () => {
    setFormData({
      name: "",
      amount: "",
      type: "fixed",
      appliesTo: "all",
      departments: [],
      description: "",
    });
  };

  const handleDepartmentToggle = (dept: string) => {
    setFormData((prev) => ({
      ...prev,
      departments: prev.departments.includes(dept)
        ? prev.departments.filter((d) => d !== dept)
        : [...prev.departments, dept],
    }));
  };

  const availableDepartments = ["IT", "HR", "Engineering", "Marketing", "Finance", "Sales", "Operations", "Management"];

  return (
    <div className="py-6 px-4 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">Allowances Management</h1>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            Configure and manage employee allowances, bonuses, and benefits
          </p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium gap-2 transition-colors"
        >
          <Plus className="h-4 w-4" /> Add Allowance
        </button>
      </div>

      {/* Status Filter Buttons */}
      <div className="mb-6 flex items-center gap-3">
        <button
          onClick={() => setViewMode("active")}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            viewMode === "active"
              ? "bg-blue-600 text-white"
              : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700"
          }`}
        >
          Active ({activeCount})
        </button>
        <button
          onClick={() => setViewMode("archived")}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            viewMode === "archived"
              ? "bg-blue-600 text-white"
              : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700"
          }`}
        >
          Archived ({archivedCount})
        </button>
      </div>

      {/* Search Bar */}
      <div className="mb-6">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search allowances..."
            className="pl-9 block w-full py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
          />
        </div>
      </div>

      {/* Allowances Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredAllowances.map((allowance) => (
          <div
            key={allowance.id}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-5"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center">
                  <DollarSign className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">{allowance.name}</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{allowance.id}</p>
                </div>
              </div>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-600 dark:text-gray-400">Amount</span>
                <span className="text-sm font-semibold text-gray-900 dark:text-white">
                  {allowance.type === "fixed" ? `₱${allowance.amount.toFixed(2)}` : `${allowance.amount}%`}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-600 dark:text-gray-400">Type</span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300 capitalize">
                  {allowance.type}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-600 dark:text-gray-400">Applies To</span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400 capitalize">
                  {allowance.appliesTo === "all" ? "All Employees" : "Specific Departments"}
                </span>
              </div>
              {allowance.departments && allowance.departments.length > 0 && (
                <div>
                  <span className="text-xs text-gray-600 dark:text-gray-400 block mb-1">Departments</span>
                  <div className="flex flex-wrap gap-1">
                    {allowance.departments.map((dept) => (
                      <span
                        key={dept}
                        className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400"
                      >
                        {dept}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <p className="text-xs text-gray-600 dark:text-gray-400 mb-4 italic">"{allowance.description}"</p>

            <div className="flex items-center gap-2 pt-4 border-t border-gray-200 dark:border-gray-700">
              {viewMode === "active" ? (
                <>
                  <button
                    onClick={() => handleEditClick(allowance)}
                    className="flex-1 inline-flex items-center justify-center gap-1 px-3 py-2 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg text-xs font-medium"
                  >
                    <Edit2 className="h-3.5 w-3.5" /> Edit
                  </button>
                  <button
                    onClick={() => handleArchive(allowance.id)}
                    className="flex-1 inline-flex items-center justify-center gap-1 px-3 py-2 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg text-xs font-medium"
                  >
                    <Archive className="h-3.5 w-3.5" /> Archive
                  </button>
                </>
              ) : (
                <button
                  onClick={() => handleRestore(allowance.id)}
                  className="flex-1 inline-flex items-center justify-center gap-1 px-3 py-2 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg text-xs font-medium"
                >
                  <ArchiveRestore className="h-3.5 w-3.5" /> Restore
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {filteredAllowances.length === 0 && (
        <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
          <DollarSign className="h-12 w-12 text-gray-400 mx-auto mb-3" />
          <p className="text-gray-500 dark:text-gray-400">No allowances found.</p>
        </div>
      )}

      {/* Add Allowance Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Add New Allowance</h2>
              <button
                onClick={() => {
                  setShowAddModal(false);
                  resetForm();
                }}
                className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md"
              >
                <X className="h-5 w-5 text-gray-500 dark:text-gray-400" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Allowance Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
                  placeholder="e.g., Transportation Allowance"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Type <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value as "fixed" | "percentage" })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
                  >
                    <option value="fixed">Fixed Amount</option>
                    <option value="percentage">Percentage</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {formData.type === "fixed" ? "Amount (₱)" : "Percentage (%)"} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    value={formData.amount}
                    onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
                    placeholder={formData.type === "fixed" ? "2000" : "10"}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Applies To <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.appliesTo}
                  onChange={(e) => setFormData({ ...formData, appliesTo: e.target.value as "all" | "specific", departments: [] })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
                >
                  <option value="all">All Employees</option>
                  <option value="specific">Specific Departments</option>
                </select>
              </div>

              {formData.appliesTo === "specific" && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Select Departments <span className="text-red-500">*</span>
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {availableDepartments.map((dept) => (
                      <label key={dept} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.departments.includes(dept)}
                          onChange={() => handleDepartmentToggle(dept)}
                          className="rounded border-gray-300 dark:border-gray-600 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="text-sm text-gray-700 dark:text-gray-300">{dept}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
                  placeholder="Brief description of this allowance..."
                />
              </div>
            </div>

            <div className="sticky bottom-0 bg-gray-50 dark:bg-gray-700/50 border-t border-gray-200 dark:border-gray-700 px-6 py-4 flex justify-end gap-3">
              <button
                onClick={() => {
                  setShowAddModal(false);
                  resetForm();
                }}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-600"
              >
                Cancel
              </button>
              <button
                onClick={handleAddAllowance}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium"
              >
                Add Allowance
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Allowance Modal */}
      {showEditModal && editingAllowance && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Edit Allowance</h2>
              <button
                onClick={() => {
                  setShowEditModal(false);
                  setEditingAllowance(null);
                  resetForm();
                }}
                className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md"
              >
                <X className="h-5 w-5 text-gray-500 dark:text-gray-400" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Allowance Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Type <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value as "fixed" | "percentage" })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
                  >
                    <option value="fixed">Fixed Amount</option>
                    <option value="percentage">Percentage</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {formData.type === "fixed" ? "Amount (₱)" : "Percentage (%)"} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    value={formData.amount}
                    onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Applies To <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.appliesTo}
                  onChange={(e) => setFormData({ ...formData, appliesTo: e.target.value as "all" | "specific", departments: [] })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
                >
                  <option value="all">All Employees</option>
                  <option value="specific">Specific Departments</option>
                </select>
              </div>

              {formData.appliesTo === "specific" && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Select Departments <span className="text-red-500">*</span>
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {availableDepartments.map((dept) => (
                      <label key={dept} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.departments.includes(dept)}
                          onChange={() => handleDepartmentToggle(dept)}
                          className="rounded border-gray-300 dark:border-gray-600 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="text-sm text-gray-700 dark:text-gray-300">{dept}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
                />
              </div>
            </div>

            <div className="sticky bottom-0 bg-gray-50 dark:bg-gray-700/50 border-t border-gray-200 dark:border-gray-700 px-6 py-4 flex justify-end gap-3">
              <button
                onClick={() => {
                  setShowEditModal(false);
                  setEditingAllowance(null);
                  resetForm();
                }}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-600"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveEdit}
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
