import { Plus, Download, Check, Clock, AlertCircle } from "lucide-react";

interface PayrollRun {
  id: string;
  period: string;
  startDate: string;
  endDate: string;
  payDate: string;
  employees: number;
  grossPay: number;
  deductions: number;
  netPay: number;
  status: "Draft" | "Processing" | "Completed" | "Failed";
}

export function Payroll() {
  const payrollRuns: PayrollRun[] = [
    {
      id: "PR-2026-06",
      period: "March 16-31, 2026",
      startDate: "2026-03-16",
      endDate: "2026-03-31",
      payDate: "2026-03-31",
      employees: 234,
      grossPay: 243647,
      deductions: 48730,
      netPay: 194917,
      status: "Draft",
    },
    {
      id: "PR-2026-05",
      period: "March 1-15, 2026",
      startDate: "2026-03-01",
      endDate: "2026-03-15",
      payDate: "2026-03-15",
      employees: 234,
      grossPay: 243646,
      deductions: 48729,
      netPay: 194917,
      status: "Completed",
    },
    {
      id: "PR-2026-04",
      period: "February 16-28, 2026",
      startDate: "2026-02-16",
      endDate: "2026-02-28",
      payDate: "2026-02-28",
      employees: 234,
      grossPay: 243647,
      deductions: 48730,
      netPay: 194917,
      status: "Completed",
    },
    {
      id: "PR-2026-03",
      period: "February 1-15, 2026",
      startDate: "2026-02-01",
      endDate: "2026-02-15",
      payDate: "2026-02-15",
      employees: 232,
      grossPay: 239840,
      deductions: 47968,
      netPay: 191872,
      status: "Completed",
    },
    {
      id: "PR-2026-02",
      period: "January 16-31, 2026",
      startDate: "2026-01-16",
      endDate: "2026-01-31",
      payDate: "2026-01-31",
      employees: 232,
      grossPay: 239840,
      deductions: 47968,
      netPay: 191872,
      status: "Completed",
    },
  ];

  const getStatusIcon = (status: PayrollRun["status"]) => {
    switch (status) {
      case "Completed":
        return <Check className="h-5 w-5 text-green-600 dark:text-green-400" />;
      case "Processing":
        return <Clock className="h-5 w-5 text-blue-600 dark:text-blue-400" />;
      case "Draft":
        return <AlertCircle className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />;
      case "Failed":
        return <AlertCircle className="h-5 w-5 text-red-600 dark:text-red-400" />;
    }
  };

  const getStatusColor = (status: PayrollRun["status"]) => {
    switch (status) {
      case "Completed":
        return "bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-400";
      case "Processing":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-400";
      case "Draft":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-400";
      case "Failed":
        return "bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-400";
    }
  };

  return (
    <div className="py-6 px-4 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">Payroll</h1>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Manage and process payroll runs</p>
        </div>
        <button className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-gray-900">
          <Plus className="h-4 w-4 mr-2" />
          New Payroll Run
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 mb-8">
        <div className="bg-white dark:bg-gray-800 overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="text-3xl font-semibold text-gray-900 dark:text-white">
                  ₱{payrollRuns[0].netPay.toLocaleString()}
                </div>
              </div>
            </div>
            <div className="mt-1 text-sm text-gray-500 dark:text-gray-400">Next Payroll (Draft)</div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="text-3xl font-semibold text-gray-900 dark:text-white">
                  {payrollRuns[0].employees}
                </div>
              </div>
            </div>
            <div className="mt-1 text-sm text-gray-500 dark:text-gray-400">Employees to be Paid</div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="text-3xl font-semibold text-gray-900 dark:text-white">
                  {payrollRuns[0].payDate}
                </div>
              </div>
            </div>
            <div className="mt-1 text-sm text-gray-500 dark:text-gray-400">Next Payment Date</div>
          </div>
        </div>
      </div>

      {/* Payroll Runs Table */}
      <div className="bg-white dark:bg-gray-800 shadow rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-medium text-gray-900 dark:text-white">Payroll Runs</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Payroll ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Period
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Pay Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Employees
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Gross Pay
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Deductions
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Net Pay
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {payrollRuns.map((payroll) => (
                <tr key={payroll.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                    {payroll.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    {payroll.period}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    {payroll.payDate}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    {payroll.employees}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    ₱{payroll.grossPay.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    ₱{payroll.deductions.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                    ₱{payroll.netPay.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      {getStatusIcon(payroll.status)}
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                          payroll.status
                        )}`}
                      >
                        {payroll.status}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300 mr-4">
                      {payroll.status === "Draft" ? "Process" : "View"}
                    </button>
                    <button className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200">
                      <Download className="h-5 w-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
