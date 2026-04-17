import { Calculator, CheckCircle, AlertTriangle, ArrowRight, Edit2, Eye, X, Save, ChevronLeft, Clock, DollarSign } from "lucide-react";
import { useState } from "react";

interface PayrollEmployee {
  id: string;
  name: string;
  department: string;
  daysWorked: number;
  basicPay: number;
  grossPay: number;
  totalDeductions: number;
  netPay: number;
  status: "draft" | "computed" | "approved";
}

interface EmployeeComputation {
  // Employee Info
  employeeId: string;
  employeeName: string;
  department: string;
  position: string;

  // Attendance & Hours
  totalDaysWorked: number;
  regularHours: number;
  overtimeHours: number;
  nightDifferentialHours: number;
  holidayHours: number;
  absentDays: number;
  lateUndertimeMinutes: number;

  // Salary Configuration
  monthlyBasicSalary: number;
  payType: string;
  allowances: { name: string; amount: number }[];
  deductions: { name: string; amount: number }[];

  // Computed Values
  basicPay: number;
  overtimePay: number;
  nightDiffPay: number;
  holidayPay: number;
  totalAllowances: number;
  grossPay: number;
  totalDeductions: number;
  netPay: number;
}

const payrollEmployees: PayrollEmployee[] = [
  {
    id: "EMP001",
    name: "Sarah Johnson",
    department: "Engineering",
    daysWorked: 15,
    basicPay: 47500.00,
    grossPay: 52250.00,
    totalDeductions: 8425.00,
    netPay: 43825.00,
    status: "computed",
  },
  {
    id: "EMP002",
    name: "Michael Chen",
    department: "Marketing",
    daysWorked: 14,
    basicPay: 39000.00,
    grossPay: 41500.00,
    totalDeductions: 6250.00,
    netPay: 35250.00,
    status: "computed",
  },
  {
    id: "EMP003",
    name: "Emily Rodriguez",
    department: "Engineering",
    daysWorked: 15,
    basicPay: 41000.00,
    grossPay: 44200.00,
    totalDeductions: 7150.00,
    netPay: 37050.00,
    status: "draft",
  },
  {
    id: "EMP004",
    name: "David Kim",
    department: "Sales",
    daysWorked: 13,
    basicPay: 32500.00,
    grossPay: 34500.00,
    totalDeductions: 5200.00,
    netPay: 29300.00,
    status: "computed",
  },
];

const sampleComputation: EmployeeComputation = {
  employeeId: "EMP001",
  employeeName: "Sarah Johnson",
  department: "Engineering",
  position: "Senior Developer",

  // Attendance & Hours
  totalDaysWorked: 15,
  regularHours: 120,
  overtimeHours: 8,
  nightDifferentialHours: 0,
  holidayHours: 8,
  absentDays: 0,
  lateUndertimeMinutes: 30,

  // Salary Configuration
  monthlyBasicSalary: 95000,
  payType: "Semi-Monthly",
  allowances: [
    { name: "Transportation Allowance", amount: 2000 },
    { name: "Meal Allowance", amount: 1500 },
    { name: "Communication Allowance", amount: 1000 },
  ],
  deductions: [
    { name: "SSS Contribution", amount: 1125 },
    { name: "PhilHealth", amount: 2375 },
    { name: "Pag-IBIG", amount: 100 },
    { name: "Withholding Tax", amount: 4650 },
    { name: "Late/Undertime", amount: 175 },
  ],

  // Computed Values
  basicPay: 47500.00,
  overtimePay: 1500.00,
  nightDiffPay: 0,
  holidayPay: 2250.00,
  totalAllowances: 4500.00,
  grossPay: 55750.00,
  totalDeductions: 8425.00,
  netPay: 47325.00,
};

export function PayrollComputation() {
  const [view, setView] = useState<"list" | "computation">("list");
  const [selectedEmployee, setSelectedEmployee] = useState<EmployeeComputation | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "draft" | "computed" | "approved">("all");

  const filteredEmployees = payrollEmployees.filter((emp) => {
    const matchesSearch = emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         emp.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         emp.department.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || emp.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleEditEmployee = (employeeId: string) => {
    // In a real app, fetch the employee's computation data
    setSelectedEmployee(sampleComputation);
    setView("computation");
  };

  const handleSaveDraft = () => {
    console.log("Saving draft for employee:", selectedEmployee?.employeeId);
    alert("Payroll computation saved as draft!");
  };

  const handleBackToList = () => {
    setView("list");
    setSelectedEmployee(null);
  };

  const totalGrossPay = filteredEmployees.reduce((sum, emp) => sum + emp.grossPay, 0);
  const totalDeductions = filteredEmployees.reduce((sum, emp) => sum + emp.totalDeductions, 0);
  const totalNetPay = filteredEmployees.reduce((sum, emp) => sum + emp.netPay, 0);

  if (view === "computation" && selectedEmployee) {
    return (
      <div className="py-6 px-4 sm:px-6 lg:px-8">
        {/* Header with Back Button */}
        <div className="mb-6">
          <button
            onClick={handleBackToList}
            className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 mb-4"
          >
            <ChevronLeft className="h-4 w-4" />
            Back to Payroll List
          </button>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">Payroll Computation</h1>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                {selectedEmployee.employeeName} • {selectedEmployee.employeeId} • {selectedEmployee.department}
              </p>
            </div>
            <button
              onClick={handleSaveDraft}
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium"
            >
              <Save className="h-4 w-4" /> Save as Draft
            </button>
          </div>
        </div>

        {/* Three Main Sections */}
        <div className="space-y-6">
          {/* 1. Attendance & Hours */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="px-5 py-4 border-b border-gray-200 dark:border-gray-700 flex items-center gap-2">
              <Clock className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              <h2 className="font-semibold text-gray-900 dark:text-white">Attendance & Hours</h2>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Total Days Worked</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{selectedEmployee.totalDaysWorked}</p>
                </div>
                <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Regular Hours</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{selectedEmployee.regularHours}h</p>
                </div>
                <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Overtime Hours</p>
                  <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{selectedEmployee.overtimeHours}h</p>
                </div>
                {selectedEmployee.nightDifferentialHours > 0 && (
                  <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Night Differential Hours</p>
                    <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">{selectedEmployee.nightDifferentialHours}h</p>
                  </div>
                )}
                {selectedEmployee.holidayHours > 0 && (
                  <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Holiday Hours Worked</p>
                    <p className="text-2xl font-bold text-green-600 dark:text-green-400">{selectedEmployee.holidayHours}h</p>
                  </div>
                )}
                <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Absent Days</p>
                  <p className="text-2xl font-bold text-red-600 dark:text-red-400">{selectedEmployee.absentDays}</p>
                </div>
                <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Late / Undertime</p>
                  <p className="text-2xl font-bold text-amber-600 dark:text-amber-400">{selectedEmployee.lateUndertimeMinutes} min</p>
                </div>
              </div>
            </div>
          </div>

          {/* 2. Salary Configuration */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="px-5 py-4 border-b border-gray-200 dark:border-gray-700 flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-green-600 dark:text-green-400" />
              <h2 className="font-semibold text-gray-900 dark:text-white">Salary Configuration</h2>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Left Column - Basic Info */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Monthly Basic Salary
                    </label>
                    <div className="text-3xl font-bold text-gray-900 dark:text-white">
                      ₱{selectedEmployee.monthlyBasicSalary.toLocaleString()}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Pay Type
                    </label>
                    <div className="inline-flex items-center px-3 py-1.5 rounded-lg bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-400 font-medium">
                      {selectedEmployee.payType}
                    </div>
                  </div>
                </div>

                {/* Right Column - Allowances & Deductions */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Allowances
                    </label>
                    <div className="space-y-2">
                      {selectedEmployee.allowances.map((allowance, idx) => (
                        <div key={idx} className="flex items-center justify-between bg-green-50 dark:bg-green-900/20 rounded-lg px-3 py-2">
                          <span className="text-sm text-gray-900 dark:text-white">{allowance.name}</span>
                          <span className="text-sm font-semibold text-green-700 dark:text-green-400">+₱{allowance.amount.toLocaleString()}</span>
                        </div>
                      ))}
                      <div className="flex items-center justify-between pt-2 border-t border-gray-200 dark:border-gray-700">
                        <span className="text-sm font-medium text-gray-900 dark:text-white">Total Allowances</span>
                        <span className="text-sm font-bold text-green-700 dark:text-green-400">₱{selectedEmployee.totalAllowances.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Deductions
                    </label>
                    <div className="space-y-2">
                      {selectedEmployee.deductions.map((deduction, idx) => (
                        <div key={idx} className="flex items-center justify-between bg-red-50 dark:bg-red-900/20 rounded-lg px-3 py-2">
                          <span className="text-sm text-gray-900 dark:text-white">{deduction.name}</span>
                          <span className="text-sm font-semibold text-red-700 dark:text-red-400">-₱{deduction.amount.toLocaleString()}</span>
                        </div>
                      ))}
                      <div className="flex items-center justify-between pt-2 border-t border-gray-200 dark:border-gray-700">
                        <span className="text-sm font-medium text-gray-900 dark:text-white">Total Deductions</span>
                        <span className="text-sm font-bold text-red-700 dark:text-red-400">₱{selectedEmployee.totalDeductions.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 3. Payroll Computation Breakdown */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="px-5 py-4 border-b border-gray-200 dark:border-gray-700 flex items-center gap-2">
              <Calculator className="h-5 w-5 text-purple-600 dark:text-purple-400" />
              <h2 className="font-semibold text-gray-900 dark:text-white">Payroll Computation Breakdown</h2>
            </div>
            <div className="p-6">
              <div className="space-y-3">
                {/* Earnings */}
                <div className="bg-green-50 dark:bg-green-900/10 rounded-lg p-4">
                  <h3 className="text-sm font-semibold text-green-800 dark:text-green-300 mb-3">Earnings</h3>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-700 dark:text-gray-300">Basic Pay ({selectedEmployee.payType})</span>
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">₱{selectedEmployee.basicPay.toLocaleString()}</span>
                    </div>
                    {selectedEmployee.overtimePay > 0 && (
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-700 dark:text-gray-300">Overtime Pay ({selectedEmployee.overtimeHours}h)</span>
                        <span className="text-sm font-semibold text-gray-900 dark:text-white">₱{selectedEmployee.overtimePay.toLocaleString()}</span>
                      </div>
                    )}
                    {selectedEmployee.nightDiffPay > 0 && (
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-700 dark:text-gray-300">Night Differential ({selectedEmployee.nightDifferentialHours}h)</span>
                        <span className="text-sm font-semibold text-gray-900 dark:text-white">₱{selectedEmployee.nightDiffPay.toLocaleString()}</span>
                      </div>
                    )}
                    {selectedEmployee.holidayPay > 0 && (
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-700 dark:text-gray-300">Holiday Pay ({selectedEmployee.holidayHours}h)</span>
                        <span className="text-sm font-semibold text-gray-900 dark:text-white">₱{selectedEmployee.holidayPay.toLocaleString()}</span>
                      </div>
                    )}
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-700 dark:text-gray-300">Allowances</span>
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">₱{selectedEmployee.totalAllowances.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-green-200 dark:border-green-800">
                      <span className="text-base font-bold text-green-800 dark:text-green-300">Gross Pay</span>
                      <span className="text-base font-bold text-green-800 dark:text-green-300">₱{selectedEmployee.grossPay.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                {/* Deductions */}
                <div className="bg-red-50 dark:bg-red-900/10 rounded-lg p-4">
                  <h3 className="text-sm font-semibold text-red-800 dark:text-red-300 mb-3">Deductions</h3>
                  <div className="space-y-2">
                    {selectedEmployee.deductions.map((deduction, idx) => (
                      <div key={idx} className="flex items-center justify-between">
                        <span className="text-sm text-gray-700 dark:text-gray-300">{deduction.name}</span>
                        <span className="text-sm font-semibold text-gray-900 dark:text-white">₱{deduction.amount.toLocaleString()}</span>
                      </div>
                    ))}
                    <div className="flex items-center justify-between pt-2 border-t border-red-200 dark:border-red-800">
                      <span className="text-base font-bold text-red-800 dark:text-red-300">Total Deductions</span>
                      <span className="text-base font-bold text-red-800 dark:text-red-300">₱{selectedEmployee.totalDeductions.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                {/* Net Pay */}
                <div className="bg-blue-100 dark:bg-blue-900/30 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-blue-900 dark:text-blue-200">NET PAY</span>
                    <span className="text-2xl font-bold text-blue-900 dark:text-blue-200">₱{selectedEmployee.netPay.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex justify-end gap-3">
                <button
                  onClick={handleBackToList}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-600"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveDraft}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium"
                >
                  Save as Draft
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // List View
  return (
    <div className="py-6 px-4 sm:px-6 lg:px-8">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">Payroll Computation</h1>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
          Review and compute employee payroll for the current pay period
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-5">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Gross Pay</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">₱{totalGrossPay.toLocaleString()}</p>
        </div>
        <div className="bg-red-50 dark:bg-red-900/10 rounded-lg border border-red-200 dark:border-red-800/50 p-5">
          <p className="text-sm text-red-600 dark:text-red-400 mb-1">Total Deductions</p>
          <p className="text-2xl font-bold text-red-700 dark:text-red-400">₱{totalDeductions.toLocaleString()}</p>
        </div>
        <div className="bg-green-50 dark:bg-green-900/10 rounded-lg border border-green-200 dark:border-green-800/50 p-5">
          <p className="text-sm text-green-600 dark:text-green-400 mb-1">Total Net Pay</p>
          <p className="text-2xl font-bold text-green-700 dark:text-green-400">₱{totalNetPay.toLocaleString()}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="mb-5 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, ID, or department..."
            className="block w-full py-2 px-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as any)}
          className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
        >
          <option value="all">All Status</option>
          <option value="draft">Draft</option>
          <option value="computed">Computed</option>
          <option value="approved">Approved</option>
        </select>
      </div>

      {/* Employee Table */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-700/50">
              <tr>
                {["Employee", "Days Worked", "Basic Pay", "Gross Pay", "Deductions", "Net Pay", "Status", "Actions"].map((h) => (
                  <th key={h} className="px-5 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-100 dark:divide-gray-700">
              {filteredEmployees.map((employee) => (
                <tr key={employee.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30">
                  <td className="px-5 py-4">
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{employee.name}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{employee.id} • {employee.department}</p>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-sm text-gray-900 dark:text-white">{employee.daysWorked}</td>
                  <td className="px-5 py-4 text-sm font-medium text-gray-900 dark:text-white">
                    ₱{employee.basicPay.toLocaleString()}
                  </td>
                  <td className="px-5 py-4 text-sm font-medium text-green-700 dark:text-green-400">
                    ₱{employee.grossPay.toLocaleString()}
                  </td>
                  <td className="px-5 py-4 text-sm font-medium text-red-700 dark:text-red-400">
                    ₱{employee.totalDeductions.toLocaleString()}
                  </td>
                  <td className="px-5 py-4 text-sm font-bold text-blue-700 dark:text-blue-400">
                    ₱{employee.netPay.toLocaleString()}
                  </td>
                  <td className="px-5 py-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                      employee.status === "approved"
                        ? "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400"
                        : employee.status === "computed"
                        ? "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400"
                        : "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-400"
                    }`}>
                      {employee.status === "approved" && <CheckCircle className="h-3 w-3 mr-1" />}
                      {employee.status.charAt(0).toUpperCase() + employee.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        className="p-1.5 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md"
                        title="Preview Payslip"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleEditEmployee(employee.id)}
                        className="p-1.5 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-md"
                        title="Edit Computation"
                      >
                        <Edit2 className="h-4 w-4" />
                      </button>
                    </div>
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
