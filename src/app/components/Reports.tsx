import { FileText, Download, Calendar, TrendingUp } from "lucide-react";

export function Reports() {
  const reportCategories = [
    {
      name: "Payroll Reports",
      icon: FileText,
      reports: [
        { name: "Payroll Summary", description: "Overview of all payroll runs", period: "Monthly" },
        { name: "Employee Earnings", description: "Detailed earnings by employee", period: "Quarterly" },
        { name: "Tax Withholding", description: "Tax deductions summary", period: "Quarterly" },
        { name: "Payroll Journal", description: "Accounting journal entries", period: "Monthly" },
      ],
    },
    {
      name: "Tax Reports",
      icon: Calendar,
      reports: [
        { name: "941 Form", description: "Quarterly federal tax return", period: "Quarterly" },
        { name: "W-2 Forms", description: "Annual wage and tax statements", period: "Annual" },
        { name: "State Tax Returns", description: "State-specific tax filings", period: "Quarterly" },
        { name: "Tax Liability", description: "Current tax obligations", period: "Monthly" },
      ],
    },
    {
      name: "Analytics",
      icon: TrendingUp,
      reports: [
        { name: "Labor Cost Analysis", description: "Department-wise labor costs", period: "Monthly" },
        { name: "Overtime Report", description: "Overtime hours and costs", period: "Monthly" },
        { name: "Headcount Report", description: "Employee count trends", period: "Monthly" },
        { name: "Benefits Enrollment", description: "Employee benefits summary", period: "Quarterly" },
      ],
    },
  ];

  const recentReports = [
    {
      name: "March 2026 Payroll Summary",
      type: "Payroll Report",
      generated: "2026-03-24",
      size: "2.4 MB",
    },
    {
      name: "Q1 2026 Tax Withholding",
      type: "Tax Report",
      generated: "2026-03-15",
      size: "1.8 MB",
    },
    {
      name: "February 2026 Labor Costs",
      type: "Analytics",
      generated: "2026-03-01",
      size: "3.2 MB",
    },
    {
      name: "February 2026 Payroll Summary",
      type: "Payroll Report",
      generated: "2026-02-28",
      size: "2.3 MB",
    },
  ];

  return (
    <div className="py-6 px-4 sm:px-6 lg:px-8">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">Reports</h1>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Generate and download payroll reports</p>
      </div>

      {/* Recent Reports */}
      <div className="bg-white dark:bg-gray-800 shadow rounded-lg mb-8">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-medium text-gray-900 dark:text-white">Recent Reports</h2>
        </div>
        <div className="overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Report Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Generated
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Size
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {recentReports.map((report, index) => (
                <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <FileText className="h-5 w-5 text-gray-400 dark:text-gray-500 mr-3" />
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{report.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                    {report.type}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                    {report.generated}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                    {report.size}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button className="inline-flex items-center text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300">
                      <Download className="h-4 w-4 mr-1" />
                      Download
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Report Categories */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {reportCategories.map((category, index) => (
          <div key={index} className="bg-white dark:bg-gray-800 shadow rounded-lg">
            <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center">
                <category.icon className="h-5 w-5 text-blue-600 dark:text-blue-400 mr-2" />
                <h3 className="text-lg font-medium text-gray-900 dark:text-white">{category.name}</h3>
              </div>
            </div>
            <div className="px-6 py-4">
              <ul className="space-y-4">
                {category.reports.map((report, reportIndex) => (
                  <li key={reportIndex}>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{report.name}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{report.description}</p>
                        <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">{report.period}</p>
                      </div>
                      <button className="ml-4 inline-flex items-center px-3 py-1.5 border border-gray-300 dark:border-gray-600 shadow-sm text-xs font-medium rounded text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-gray-800">
                        Generate
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
