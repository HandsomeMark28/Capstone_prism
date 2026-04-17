import { Plus, AlertCircle, Edit2, Trash2, X } from "lucide-react";
import { useState } from "react";

type Tab = "sss" | "philhealth" | "pagibig" | "tax" | "custom";

const sssRates = [
  { salaryFrom: "0", salaryTo: "4999.99", monthlySalaryCredit: "4250.00", employeeShare: "180.00", employerShare: "390.00", totalContribution: "570.00", ecContribution: "10.00", effectiveDate: "2026-01-01" },
  { salaryFrom: "5000", salaryTo: "9999.99", monthlySalaryCredit: "7500.00", employeeShare: "225.00", employerShare: "487.50", totalContribution: "712.50", ecContribution: "10.00", effectiveDate: "2026-01-01" },
  { salaryFrom: "10000", salaryTo: "14999.99", monthlySalaryCredit: "12500.00", employeeShare: "450.00", employerShare: "975.00", totalContribution: "1425.00", ecContribution: "10.00", effectiveDate: "2026-01-01" },
  { salaryFrom: "15000", salaryTo: "19999.99", monthlySalaryCredit: "17500.00", employeeShare: "675.00", employerShare: "1462.50", totalContribution: "2137.50", ecContribution: "10.00", effectiveDate: "2026-01-01" },
  { salaryFrom: "20000", salaryTo: "24999.99", monthlySalaryCredit: "22500.00", employeeShare: "900.00", employerShare: "1950.00", totalContribution: "2850.00", ecContribution: "10.00", effectiveDate: "2026-01-01" },
  { salaryFrom: "25000", salaryTo: "999999", monthlySalaryCredit: "30000.00", employeeShare: "1125.00", employerShare: "2437.50", totalContribution: "3562.50", ecContribution: "10.00", effectiveDate: "2026-01-01" },
];

const philhealthRates = [
  { contributionRate: "0%", salaryFrom: "0", salaryTo: "10000", effectiveDate: "2026-01-01" },
  { contributionRate: "5%", salaryFrom: "10001", salaryTo: "99999", effectiveDate: "2026-01-01" },
  { contributionRate: "5%", salaryFrom: "100000", salaryTo: "999999", effectiveDate: "2026-01-01" },
];

const pagibigRates = [
  { employeeRate: "1%", employerRate: "2%", salaryFrom: "0", salaryTo: "1500", effectiveDate: "2026-01-01" },
  { employeeRate: "2%", employerRate: "2%", salaryFrom: "1501", salaryTo: "999999", effectiveDate: "2026-01-01" },
];

const birRates = [
  { salaryFrom: "0", salaryTo: "20833", baseTax: "0", percentOver: "0%", effectiveDate: "2026-01-01" },
  { salaryFrom: "20834", salaryTo: "33332", baseTax: "0", percentOver: "20%", effectiveDate: "2026-01-01" },
  { salaryFrom: "33333", salaryTo: "66666", baseTax: "2500", percentOver: "25%", effectiveDate: "2026-01-01" },
  { salaryFrom: "66667", salaryTo: "166666", baseTax: "10833", percentOver: "30%", effectiveDate: "2026-01-01" },
  { salaryFrom: "166667", salaryTo: "666666", baseTax: "40833", percentOver: "32%", effectiveDate: "2026-01-01" },
  { salaryFrom: "666667", salaryTo: "999999999", baseTax: "200833", percentOver: "35%", effectiveDate: "2026-01-01" },
];

const customRates = [
  { rateName: "Night Differential", rateValue: "10%", rateType: "percentage", appliesTo: "basic", effectiveDate: "2026-01-01" },
  { rateName: "Overtime Rate", rateValue: "125%", rateType: "percentage", appliesTo: "basic", effectiveDate: "2026-01-01" },
  { rateName: "Holiday Pay", rateValue: "200%", rateType: "percentage", appliesTo: "basic", effectiveDate: "2026-01-01" },
];

const tabs: { key: Tab; label: string; color: string }[] = [
  { key: "sss", label: "SSS", color: "amber" },
  { key: "philhealth", label: "PhilHealth", color: "blue" },
  { key: "pagibig", label: "Pag-IBIG", color: "green" },
  { key: "tax", label: "BIR Withholding Tax", color: "purple" },
  { key: "custom", label: "Custom Rates", color: "indigo" },
];

const tabActive: Record<string, string> = {
  amber: "border-amber-500 text-amber-600 dark:text-amber-400",
  blue: "border-blue-500 text-blue-600 dark:text-blue-400",
  green: "border-green-500 text-green-600 dark:text-green-400",
  purple: "border-purple-500 text-purple-600 dark:text-purple-400",
  indigo: "border-indigo-500 text-indigo-600 dark:text-indigo-400",
};

export function ConfigurableRates() {
  const [activeTab, setActiveTab] = useState<Tab>("sss");
  const [showAddModal, setShowAddModal] = useState(false);
  const [formData, setFormData] = useState<any>({});

  const currentTab = tabs.find((t) => t.key === activeTab)!;

  const resetForm = () => {
    setFormData({});
  };

  const handleAddRate = () => {
    console.log("Adding rate:", formData);
    setShowAddModal(false);
    resetForm();
  };

  return (
    <div className="py-6 px-4 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">Configurable Rates</h1>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            Manage government-mandated contribution rates and tax tables without modifying source code
          </p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="inline-flex items-center px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-sm font-medium gap-2 transition-colors"
        >
          <Plus className="h-4 w-4" /> Add Rate
        </button>
      </div>

      {/* Info banner */}
      <div className="mb-5 flex items-start gap-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/50 rounded-lg p-4">
        <AlertCircle className="h-5 w-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-medium text-amber-800 dark:text-amber-300">Important Notice</p>
          <p className="text-xs text-amber-700 dark:text-amber-400 mt-0.5">
            Changes to these rates will take effect on the next payroll computation cycle. All modifications are logged in the Audit Trail.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 dark:border-gray-700 mb-6">
        <nav className="flex gap-0">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setActiveTab(t.key)}
              className={`px-5 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === t.key
                  ? tabActive[t.color]
                  : "border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
              }`}
            >
              {t.label}
            </button>
          ))}
        </nav>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
          <h2 className="font-medium text-gray-900 dark:text-white">{currentTab.label} Rates</h2>
          <span className="text-xs text-gray-500 dark:text-gray-400">Effective: January 2026</span>
        </div>

        <div className="overflow-x-auto">
          {activeTab === "sss" && (
            <table className="min-w-full divide-y divide-gray-100 dark:divide-gray-700">
              <thead className="bg-gray-50 dark:bg-gray-700/50">
                <tr>
                  {["Salary From", "Salary To", "Monthly Salary Credit", "Employee Share", "Employer Share", "Total Contribution", "EC Contribution", "Effective Date", "Actions"].map((h) => (
                    <th key={h} className="px-5 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                {sssRates.map((r, i) => (
                  <tr key={i} className="hover:bg-gray-50 dark:hover:bg-gray-700/30">
                    <td className="px-5 py-3 text-sm text-gray-900 dark:text-white">₱{r.salaryFrom}</td>
                    <td className="px-5 py-3 text-sm text-gray-900 dark:text-white">₱{r.salaryTo}</td>
                    <td className="px-5 py-3 text-sm text-gray-700 dark:text-gray-300">₱{r.monthlySalaryCredit}</td>
                    <td className="px-5 py-3 text-sm text-gray-700 dark:text-gray-300">₱{r.employeeShare}</td>
                    <td className="px-5 py-3 text-sm text-gray-700 dark:text-gray-300">₱{r.employerShare}</td>
                    <td className="px-5 py-3 text-sm font-medium text-gray-900 dark:text-white">₱{r.totalContribution}</td>
                    <td className="px-5 py-3 text-sm text-gray-700 dark:text-gray-300">₱{r.ecContribution}</td>
                    <td className="px-5 py-3 text-sm text-gray-500 dark:text-gray-400">{r.effectiveDate}</td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <button className="p-1.5 text-amber-600 hover:bg-amber-50 dark:text-amber-400 dark:hover:bg-amber-900/20 rounded-md">
                          <Edit2 className="h-4 w-4" />
                        </button>
                        <button className="p-1.5 text-red-500 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20 rounded-md">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {activeTab === "philhealth" && (
            <table className="min-w-full divide-y divide-gray-100 dark:divide-gray-700">
              <thead className="bg-gray-50 dark:bg-gray-700/50">
                <tr>
                  {["Contribution Rate", "Salary From", "Salary To", "Effective Date", "Actions"].map((h) => (
                    <th key={h} className="px-5 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                {philhealthRates.map((r, i) => (
                  <tr key={i} className="hover:bg-gray-50 dark:hover:bg-gray-700/30">
                    <td className="px-5 py-3 text-sm font-medium text-gray-900 dark:text-white">{r.contributionRate}</td>
                    <td className="px-5 py-3 text-sm text-gray-700 dark:text-gray-300">₱{r.salaryFrom}</td>
                    <td className="px-5 py-3 text-sm text-gray-700 dark:text-gray-300">₱{r.salaryTo}</td>
                    <td className="px-5 py-3 text-sm text-gray-500 dark:text-gray-400">{r.effectiveDate}</td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <button className="p-1.5 text-amber-600 hover:bg-amber-50 dark:text-amber-400 dark:hover:bg-amber-900/20 rounded-md">
                          <Edit2 className="h-4 w-4" />
                        </button>
                        <button className="p-1.5 text-red-500 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20 rounded-md">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {activeTab === "pagibig" && (
            <table className="min-w-full divide-y divide-gray-100 dark:divide-gray-700">
              <thead className="bg-gray-50 dark:bg-gray-700/50">
                <tr>
                  {["Employee Rate", "Employer Rate", "Salary From", "Salary To", "Effective Date", "Actions"].map((h) => (
                    <th key={h} className="px-5 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                {pagibigRates.map((r, i) => (
                  <tr key={i} className="hover:bg-gray-50 dark:hover:bg-gray-700/30">
                    <td className="px-5 py-3 text-sm font-medium text-gray-900 dark:text-white">{r.employeeRate}</td>
                    <td className="px-5 py-3 text-sm font-medium text-gray-900 dark:text-white">{r.employerRate}</td>
                    <td className="px-5 py-3 text-sm text-gray-700 dark:text-gray-300">₱{r.salaryFrom}</td>
                    <td className="px-5 py-3 text-sm text-gray-700 dark:text-gray-300">₱{r.salaryTo}</td>
                    <td className="px-5 py-3 text-sm text-gray-500 dark:text-gray-400">{r.effectiveDate}</td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <button className="p-1.5 text-amber-600 hover:bg-amber-50 dark:text-amber-400 dark:hover:bg-amber-900/20 rounded-md">
                          <Edit2 className="h-4 w-4" />
                        </button>
                        <button className="p-1.5 text-red-500 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20 rounded-md">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {activeTab === "tax" && (
            <table className="min-w-full divide-y divide-gray-100 dark:divide-gray-700">
              <thead className="bg-gray-50 dark:bg-gray-700/50">
                <tr>
                  {["Salary From", "Salary To", "Base Tax", "Percent Over", "Effective Date", "Actions"].map((h) => (
                    <th key={h} className="px-5 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                {birRates.map((r, i) => (
                  <tr key={i} className="hover:bg-gray-50 dark:hover:bg-gray-700/30">
                    <td className="px-5 py-3 text-sm text-gray-900 dark:text-white">₱{r.salaryFrom}</td>
                    <td className="px-5 py-3 text-sm text-gray-900 dark:text-white">₱{r.salaryTo}</td>
                    <td className="px-5 py-3 text-sm text-gray-700 dark:text-gray-300">₱{r.baseTax}</td>
                    <td className="px-5 py-3 text-sm font-medium text-gray-900 dark:text-white">{r.percentOver}</td>
                    <td className="px-5 py-3 text-sm text-gray-500 dark:text-gray-400">{r.effectiveDate}</td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <button className="p-1.5 text-amber-600 hover:bg-amber-50 dark:text-amber-400 dark:hover:bg-amber-900/20 rounded-md">
                          <Edit2 className="h-4 w-4" />
                        </button>
                        <button className="p-1.5 text-red-500 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20 rounded-md">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {activeTab === "custom" && (
            <table className="min-w-full divide-y divide-gray-100 dark:divide-gray-700">
              <thead className="bg-gray-50 dark:bg-gray-700/50">
                <tr>
                  {["Rate Name", "Rate Value", "Rate Type", "Applies To", "Effective Date", "Actions"].map((h) => (
                    <th key={h} className="px-5 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                {customRates.map((r, i) => (
                  <tr key={i} className="hover:bg-gray-50 dark:hover:bg-gray-700/30">
                    <td className="px-5 py-3 text-sm font-medium text-gray-900 dark:text-white">{r.rateName}</td>
                    <td className="px-5 py-3 text-sm text-gray-700 dark:text-gray-300">{r.rateValue}</td>
                    <td className="px-5 py-3">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-400 capitalize">
                        {r.rateType}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-sm text-gray-700 dark:text-gray-300 capitalize">{r.appliesTo}</td>
                    <td className="px-5 py-3 text-sm text-gray-500 dark:text-gray-400">{r.effectiveDate}</td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <button className="p-1.5 text-amber-600 hover:bg-amber-50 dark:text-amber-400 dark:hover:bg-amber-900/20 rounded-md">
                          <Edit2 className="h-4 w-4" />
                        </button>
                        <button className="p-1.5 text-red-500 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20 rounded-md">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Add Rate Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Add New {currentTab.label} Rate</h2>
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

            <div className="p-6">
              {activeTab === "sss" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Salary From (₱) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      value={formData.salaryFrom || ""}
                      onChange={(e) => setFormData({ ...formData, salaryFrom: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-amber-500 text-sm"
                      placeholder="0"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Salary To (₱) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      value={formData.salaryTo || ""}
                      onChange={(e) => setFormData({ ...formData, salaryTo: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-amber-500 text-sm"
                      placeholder="4999.99"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Monthly Salary Credit (₱) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      value={formData.monthlySalaryCredit || ""}
                      onChange={(e) => setFormData({ ...formData, monthlySalaryCredit: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-amber-500 text-sm"
                      placeholder="4250.00"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Employee Share (₱) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      value={formData.employeeShare || ""}
                      onChange={(e) => setFormData({ ...formData, employeeShare: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-amber-500 text-sm"
                      placeholder="180.00"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Employer Share (₱) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      value={formData.employerShare || ""}
                      onChange={(e) => setFormData({ ...formData, employerShare: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-amber-500 text-sm"
                      placeholder="390.00"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Total Contribution (₱) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      value={formData.totalContribution || ""}
                      onChange={(e) => setFormData({ ...formData, totalContribution: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-amber-500 text-sm"
                      placeholder="570.00"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                      EC Contribution (₱) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      value={formData.ecContribution || ""}
                      onChange={(e) => setFormData({ ...formData, ecContribution: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-amber-500 text-sm"
                      placeholder="10.00"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Effective Date <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="date"
                      value={formData.effectiveDate || ""}
                      onChange={(e) => setFormData({ ...formData, effectiveDate: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-amber-500 text-sm"
                    />
                  </div>
                </div>
              )}

              {activeTab === "philhealth" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Contribution Rate <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.contributionRate || ""}
                      onChange={(e) => setFormData({ ...formData, contributionRate: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-amber-500 text-sm"
                      placeholder="5%"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Salary From (₱) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      value={formData.salaryFrom || ""}
                      onChange={(e) => setFormData({ ...formData, salaryFrom: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-amber-500 text-sm"
                      placeholder="0"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Salary To (₱) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      value={formData.salaryTo || ""}
                      onChange={(e) => setFormData({ ...formData, salaryTo: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-amber-500 text-sm"
                      placeholder="10000"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Effective Date <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="date"
                      value={formData.effectiveDate || ""}
                      onChange={(e) => setFormData({ ...formData, effectiveDate: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-amber-500 text-sm"
                    />
                  </div>
                </div>
              )}

              {activeTab === "pagibig" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Employee Rate <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.employeeRate || ""}
                      onChange={(e) => setFormData({ ...formData, employeeRate: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-amber-500 text-sm"
                      placeholder="1%"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Employer Rate <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.employerRate || ""}
                      onChange={(e) => setFormData({ ...formData, employerRate: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-amber-500 text-sm"
                      placeholder="2%"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Salary From (₱) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      value={formData.salaryFrom || ""}
                      onChange={(e) => setFormData({ ...formData, salaryFrom: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-amber-500 text-sm"
                      placeholder="0"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Salary To (₱) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      value={formData.salaryTo || ""}
                      onChange={(e) => setFormData({ ...formData, salaryTo: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-amber-500 text-sm"
                      placeholder="1500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Effective Date <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="date"
                      value={formData.effectiveDate || ""}
                      onChange={(e) => setFormData({ ...formData, effectiveDate: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-amber-500 text-sm"
                    />
                  </div>
                </div>
              )}

              {activeTab === "tax" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Salary From (₱) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      value={formData.salaryFrom || ""}
                      onChange={(e) => setFormData({ ...formData, salaryFrom: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-amber-500 text-sm"
                      placeholder="0"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Salary To (₱) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      value={formData.salaryTo || ""}
                      onChange={(e) => setFormData({ ...formData, salaryTo: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-amber-500 text-sm"
                      placeholder="20833"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Base Tax (₱) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      value={formData.baseTax || ""}
                      onChange={(e) => setFormData({ ...formData, baseTax: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-amber-500 text-sm"
                      placeholder="0"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Percent Over <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.percentOver || ""}
                      onChange={(e) => setFormData({ ...formData, percentOver: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-amber-500 text-sm"
                      placeholder="0%"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Effective Date <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="date"
                      value={formData.effectiveDate || ""}
                      onChange={(e) => setFormData({ ...formData, effectiveDate: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-amber-500 text-sm"
                    />
                  </div>
                </div>
              )}

              {activeTab === "custom" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Rate Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.rateName || ""}
                      onChange={(e) => setFormData({ ...formData, rateName: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-amber-500 text-sm"
                      placeholder="Night Differential"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Rate Value <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.rateValue || ""}
                      onChange={(e) => setFormData({ ...formData, rateValue: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-amber-500 text-sm"
                      placeholder="10% or 500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Rate Type <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={formData.rateType || ""}
                      onChange={(e) => setFormData({ ...formData, rateType: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-amber-500 text-sm"
                    >
                      <option value="">Select Type</option>
                      <option value="percentage">Percentage</option>
                      <option value="fixed">Fixed</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Applies To <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={formData.appliesTo || ""}
                      onChange={(e) => setFormData({ ...formData, appliesTo: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-amber-500 text-sm"
                    >
                      <option value="">Select Base</option>
                      <option value="basic">Basic Salary</option>
                      <option value="gross">Gross Salary</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Effective Date <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="date"
                      value={formData.effectiveDate || ""}
                      onChange={(e) => setFormData({ ...formData, effectiveDate: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-amber-500 text-sm"
                    />
                  </div>
                </div>
              )}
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
                onClick={handleAddRate}
                className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-sm font-medium"
              >
                Add Rate
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
