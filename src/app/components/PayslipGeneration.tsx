import { useApp } from "../contexts/AppContext";
import { Receipt, Download, Eye, CheckCircle, Users, User, AlertTriangle } from "lucide-react";
import { useState } from "react";

const periods = ["March 16–31, 2026", "March 1–15, 2026", "February 16–28, 2026"];

export function PayslipGeneration() {
  const { employees } = useApp();
  const [period, setPeriod] = useState(periods[0]);
  const [mode, setMode] = useState<"all" | "individual">("all");
  const [selectedEmp, setSelectedEmp] = useState(employees[0]?.id || "");
  const [generated, setGenerated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);

  const isPayrollFinalized = true;
  const selectedEmployee = employees.find((e) => e.id === selectedEmp) || employees[0];

  const handleGenerate = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); setGenerated(true); }, 1500);
  };

  return (
    <div className="py-6 px-4 sm:px-6 lg:px-8">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">Payslip Generation</h1>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
          Generate individual employee payslips itemizing earnings, deductions, and net pay
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Setup Panel */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-5">
            <h2 className="font-medium text-gray-900 dark:text-white mb-4">Generation Setup</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Pay Period</label>
                <select
                  value={period} onChange={(e) => { setPeriod(e.target.value); setGenerated(false); }}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
                >
                  {periods.map((p) => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>

              {/* Finalized check */}
              {isPayrollFinalized ? (
                <div className="flex items-center gap-2 p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800/50 rounded-lg">
                  <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400 flex-shrink-0" />
                  <p className="text-xs text-green-700 dark:text-green-400 font-medium">Payroll finalized for this period</p>
                </div>
              ) : (
                <div className="flex items-center gap-2 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/50 rounded-lg">
                  <AlertTriangle className="h-4 w-4 text-red-600 dark:text-red-400 flex-shrink-0" />
                  <p className="text-xs text-red-700 dark:text-red-400">Payroll not yet finalized</p>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Generate For</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setMode("all")}
                    className={`flex flex-col items-center gap-1.5 p-3 rounded-lg border-2 transition-all ${
                      mode === "all" ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20" : "border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"
                    }`}
                  >
                    <Users className={`h-5 w-5 ${mode === "all" ? "text-blue-600 dark:text-blue-400" : "text-gray-400"}`} />
                    <span className={`text-xs font-medium ${mode === "all" ? "text-blue-700 dark:text-blue-400" : "text-gray-600 dark:text-gray-400"}`}>All Employees</span>
                  </button>
                  <button
                    onClick={() => setMode("individual")}
                    className={`flex flex-col items-center gap-1.5 p-3 rounded-lg border-2 transition-all ${
                      mode === "individual" ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20" : "border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"
                    }`}
                  >
                    <User className={`h-5 w-5 ${mode === "individual" ? "text-blue-600 dark:text-blue-400" : "text-gray-400"}`} />
                    <span className={`text-xs font-medium ${mode === "individual" ? "text-blue-700 dark:text-blue-400" : "text-gray-600 dark:text-gray-400"}`}>Individual</span>
                  </button>
                </div>
              </div>

              {mode === "individual" && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Select Employee</label>
                  <select
                    value={selectedEmp} onChange={(e) => setSelectedEmp(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
                  >
                    {employees.map((e) => <option key={e.id} value={e.id}>{e.name} – {e.id}</option>)}
                  </select>
                </div>
              )}

              <button
                onClick={handleGenerate}
                disabled={!isPayrollFinalized || loading}
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition-colors"
              >
                {loading ? <><Receipt className="h-4 w-4 animate-pulse" /> Generating…</> : <><Receipt className="h-4 w-4" /> Generate Payslips</>}
              </button>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="lg:col-span-2">
          {generated ? (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="px-5 py-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
                <h2 className="font-medium text-gray-900 dark:text-white">
                  {mode === "all" ? `All Payslips — ${period}` : `Payslip: ${selectedEmployee.name}`}
                </h2>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-green-600 dark:text-green-400 flex items-center gap-1">
                    <CheckCircle className="h-3.5 w-3.5" /> Generated
                  </span>
                  <button className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-xs font-medium">
                    <Download className="h-3.5 w-3.5" />
                    {mode === "all" ? "Download All (ZIP)" : "Download PDF"}
                  </button>
                </div>
              </div>

              {mode === "all" ? (
                <div className="divide-y divide-gray-100 dark:divide-gray-700">
                  {employees.map((e) => (
                    <div key={e.id} className="px-5 py-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold">
                          {e.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900 dark:text-white">{e.name}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">{e.id} · {e.dept}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <p className="text-sm font-semibold text-green-700 dark:text-green-400">₱{(e.netPay || 15000).toLocaleString()}</p>
                        <button
                          onClick={() => setPreview(preview === e.id ? null : e.id)}
                          className="p-1.5 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button className="p-1.5 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-md">
                          <Download className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                /* Individual payslip preview */
                <div className="p-5">
                  <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-5 font-mono text-sm">
                    <div className="text-center mb-4 pb-4 border-b border-gray-200 dark:border-gray-700">
                      <p className="font-bold text-gray-900 dark:text-white">Wing Assistant PRISM</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">PAYSLIP — {period}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-x-8 gap-y-2 mb-4 text-xs">
                      <div><span className="text-gray-500 dark:text-gray-400">Employee:</span> <span className="text-gray-900 dark:text-white font-medium">{selectedEmployee.name}</span></div>
                      <div><span className="text-gray-500 dark:text-gray-400">ID:</span> <span className="text-gray-900 dark:text-white">{selectedEmployee.id}</span></div>
                      <div><span className="text-gray-500 dark:text-gray-400">Department:</span> <span className="text-gray-900 dark:text-white">{selectedEmployee.dept}</span></div>
                      <div><span className="text-gray-500 dark:text-gray-400">Period:</span> <span className="text-gray-900 dark:text-white">{period}</span></div>
                    </div>
                    <div className="border-t border-gray-200 dark:border-gray-700 pt-3 mb-3">
                      <p className="font-bold text-gray-900 dark:text-white mb-2 text-xs uppercase">Earnings</p>
                      {[["Basic Pay", "21,000.00"], ["Overtime Pay", "1,500.00"]].map(([l, v]) => (
                        <div key={l} className="flex justify-between text-xs py-0.5">
                          <span className="text-gray-600 dark:text-gray-400">{l}</span>
                          <span className="text-gray-900 dark:text-white">₱{v}</span>
                        </div>
                      ))}
                      <div className="flex justify-between text-xs py-0.5 border-t border-gray-100 dark:border-gray-700 mt-1 font-medium">
                        <span className="text-gray-900 dark:text-white">Gross Pay</span>
                        <span className="text-gray-900 dark:text-white">₱22,500.00</span>
                      </div>
                    </div>
                    <div className="border-t border-gray-200 dark:border-gray-700 pt-3 mb-3">
                      <p className="font-bold text-gray-900 dark:text-white mb-2 text-xs uppercase">Deductions</p>
                      {[["SSS", "1,125.00"], ["PhilHealth", "562.50"], ["Pag-IBIG", "100.00"], ["Withholding Tax", "1,300.00"]].map(([l, v]) => (
                        <div key={l} className="flex justify-between text-xs py-0.5">
                          <span className="text-gray-600 dark:text-gray-400">{l}</span>
                          <span className="text-red-600 dark:text-red-400">–₱{v}</span>
                        </div>
                      ))}
                    </div>
                    <div className="border-t-2 border-gray-900 dark:border-white pt-2">
                      <div className="flex justify-between font-bold text-sm">
                        <span className="text-gray-900 dark:text-white">NET PAY</span>
                        <span className="text-green-700 dark:text-green-400">₱{(selectedEmployee?.netPay || 15000).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="px-5 py-4 border-t border-gray-200 dark:border-gray-700">
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  ✓ Payslips are now available to employees via their portal.
                </p>
              </div>
            </div>
          ) : (
            <div className="bg-white dark:bg-gray-800 rounded-lg border border-dashed border-gray-300 dark:border-gray-600 h-64 flex items-center justify-center">
              <div className="text-center">
                <Receipt className="h-10 w-10 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
                <p className="text-gray-500 dark:text-gray-400 text-sm">Configure setup and click <strong>Generate Payslips</strong></p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
