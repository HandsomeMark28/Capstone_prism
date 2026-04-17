import { Download, FileCheck, Eye, AlertCircle } from "lucide-react";
import { useState } from "react";

const payslips = [
  { period: "March 1–15, 2026", payDate: "2026-03-15", grossPay: 22500, netPay: 19412.5, status: "Available" },
  { period: "February 16–28, 2026", payDate: "2026-02-28", grossPay: 22500, netPay: 19412.5, status: "Available" },
  { period: "February 1–15, 2026", payDate: "2026-02-15", grossPay: 22000, netPay: 18962.5, status: "Available" },
  { period: "January 16–31, 2026", payDate: "2026-01-31", grossPay: 22000, netPay: 18962.5, status: "Available" },
  { period: "March 16–31, 2026", payDate: "2026-03-31", grossPay: 0, netPay: 0, status: "Not Yet Available" },
];

interface PayslipDetail {
  period: string; payDate: string; grossPay: number; netPay: number;
  earnings: { label: string; amount: number }[];
  deductions: { label: string; amount: number }[];
}

const payslipDetails: Record<string, PayslipDetail> = {
  "March 1–15, 2026": {
    period: "March 1–15, 2026", payDate: "2026-03-15", grossPay: 22500, netPay: 19412.5,
    earnings: [{ label: "Basic Pay", amount: 21000 }, { label: "Overtime Pay", amount: 1500 }],
    deductions: [{ label: "SSS", amount: 1125 }, { label: "PhilHealth", amount: 562.5 }, { label: "Pag-IBIG", amount: 100 }, { label: "Withholding Tax", amount: 1300 }],
  },
};

export function PayslipViewing() {
  const [selectedPeriod, setSelectedPeriod] = useState(payslips[0].period);
  const [viewMode, setViewMode] = useState<"list" | "detail">("list");

  const selectedPayslip = payslips.find((p) => p.period === selectedPeriod)!;
  const detail = payslipDetails[selectedPeriod];
  const isAvailable = selectedPayslip.status === "Available";

  return (
    <div className="py-6 px-4 sm:px-6 lg:px-8">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">My Payslip</h1>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">View and download your payslips for each pay period</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Payslip List */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="px-5 py-4 border-b border-gray-200 dark:border-gray-700">
            <h2 className="font-medium text-gray-900 dark:text-white">Pay Periods</h2>
          </div>
          <div className="divide-y divide-gray-100 dark:divide-gray-700">
            {payslips.map((p, i) => (
              <button
                key={i}
                onClick={() => { setSelectedPeriod(p.period); setViewMode("list"); }}
                className={`w-full px-5 py-4 text-left transition-colors ${
                  selectedPeriod === p.period
                    ? "bg-green-50 dark:bg-green-900/20 border-l-2 border-green-500"
                    : "hover:bg-gray-50 dark:hover:bg-gray-700/30"
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <p className={`text-sm font-medium ${selectedPeriod === p.period ? "text-green-700 dark:text-green-400" : "text-gray-900 dark:text-white"}`}>
                    {p.period}
                  </p>
                  {p.status === "Available"
                    ? <FileCheck className="h-4 w-4 text-green-500 flex-shrink-0" />
                    : <AlertCircle className="h-4 w-4 text-gray-400 flex-shrink-0" />}
                </div>
                {p.status === "Available" ? (
                  <p className="text-xs text-gray-500 dark:text-gray-400">Net Pay: <span className="font-semibold text-gray-900 dark:text-white">₱{p.netPay.toLocaleString()}</span></p>
                ) : (
                  <p className="text-xs text-orange-600 dark:text-orange-400">Not yet available</p>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Payslip View */}
        <div className="lg:col-span-2">
          {!isAvailable ? (
            <div className="bg-white dark:bg-gray-800 rounded-lg border border-orange-200 dark:border-orange-800/50 p-10 text-center">
              <AlertCircle className="h-10 w-10 text-orange-400 mx-auto mb-3" />
              <p className="font-medium text-gray-900 dark:text-white mb-1">Payslip Not Yet Available</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">The payroll for <strong>{selectedPeriod}</strong> has not been finalized yet. Please check back after {selectedPayslip.payDate}.</p>
            </div>
          ) : detail ? (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="px-5 py-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
                <h2 className="font-medium text-gray-900 dark:text-white">Payslip — {selectedPeriod}</h2>
                <div className="flex gap-2">
                  <button
                    onClick={() => setViewMode(viewMode === "detail" ? "list" : "detail")}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-md text-xs font-medium hover:bg-gray-50 dark:hover:bg-gray-700"
                  >
                    <Eye className="h-3.5 w-3.5" /> {viewMode === "detail" ? "Summary" : "Detailed View"}
                  </button>
                  <button className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white rounded-md text-xs font-medium">
                    <Download className="h-3.5 w-3.5" /> Download PDF
                  </button>
                </div>
              </div>

              <div className="p-5">
                {/* Header */}
                <div className="text-center pb-5 border-b border-gray-200 dark:border-gray-700 mb-5">
                  <p className="font-bold text-gray-900 dark:text-white text-lg">Wing Assistant PRISM</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">OFFICIAL PAYSLIP</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Pay Period: {detail.period} · Pay Date: {detail.payDate}</p>
                </div>

                {/* Employee Info */}
                <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm mb-5 pb-5 border-b border-gray-200 dark:border-gray-700">
                  {[
                    ["Employee Name", "Juan Dela Cruz"],
                    ["Employee ID", "EMP002"],
                    ["Department", "Engineering"],
                    ["Position", "Senior Developer"],
                  ].map(([l, v]) => (
                    <div key={l} className="flex gap-2">
                      <span className="text-gray-500 dark:text-gray-400 w-36 flex-shrink-0">{l}:</span>
                      <span className="font-medium text-gray-900 dark:text-white">{v}</span>
                    </div>
                  ))}
                </div>

                {/* Earnings & Deductions */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-5">
                  <div>
                    <p className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase mb-3">Earnings</p>
                    <div className="space-y-2">
                      {detail.earnings.map((e) => (
                        <div key={e.label} className="flex justify-between text-sm">
                          <span className="text-gray-600 dark:text-gray-400">{e.label}</span>
                          <span className="font-medium text-gray-900 dark:text-white">₱{e.amount.toLocaleString()}</span>
                        </div>
                      ))}
                      <div className="flex justify-between text-sm font-semibold pt-2 border-t border-gray-200 dark:border-gray-700">
                        <span className="text-gray-900 dark:text-white">Gross Pay</span>
                        <span className="text-gray-900 dark:text-white">₱{detail.grossPay.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase mb-3">Deductions</p>
                    <div className="space-y-2">
                      {detail.deductions.map((d) => (
                        <div key={d.label} className="flex justify-between text-sm">
                          <span className="text-gray-600 dark:text-gray-400">{d.label}</span>
                          <span className="font-medium text-red-600 dark:text-red-400">–₱{d.amount.toLocaleString()}</span>
                        </div>
                      ))}
                      <div className="flex justify-between text-sm font-semibold pt-2 border-t border-gray-200 dark:border-gray-700">
                        <span className="text-gray-900 dark:text-white">Total Deductions</span>
                        <span className="text-red-600 dark:text-red-400">–₱{detail.deductions.reduce((s, d) => s + d.amount, 0).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Net Pay */}
                <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800/50 rounded-xl p-4 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-green-700 dark:text-green-400">NET PAY</p>
                    <p className="text-xs text-green-600 dark:text-green-500">Credited to your bank account on {detail.payDate}</p>
                  </div>
                  <p className="text-3xl font-bold text-green-700 dark:text-green-400">₱{detail.netPay.toLocaleString()}</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-10 text-center">
              <FileCheck className="h-10 w-10 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
              <p className="text-gray-500 dark:text-gray-400">Select a pay period to view your payslip</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
