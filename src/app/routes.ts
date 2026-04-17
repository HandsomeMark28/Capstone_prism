import { createBrowserRouter } from "react-router";
import { RootLayout } from "./components/RootLayout";
import { Dashboard } from "./components/Dashboard";
import { Login } from "./components/Login";
import { NotFound } from "./components/NotFound";

// Super Admin
import { UserManagement } from "./components/UserManagement";
import { ConfigurableRates } from "./components/ConfigurableRates";
import { SystemMaintenance } from "./components/SystemMaintenance";
import { AuditLog } from "./components/AuditLog";

// HR / Payroll Admin
import { Employees } from "./components/Employees";
import { DTRManagement } from "./components/DTRManagement";
import { AttendanceVerification } from "./components/AttendanceVerification";
import { LeaveManagement } from "./components/LeaveManagement";
import { AllowancesManagement } from "./components/AllowancesManagement";
import { PayrollComputation } from "./components/PayrollComputation";
import { Payroll } from "./components/Payroll";
import { Reports } from "./components/Reports";
import { PayslipGeneration } from "./components/PayslipGeneration";

// Employee
import { ClockIn } from "./components/ClockIn";
import { DTRViewing } from "./components/DTRViewing";
import { AttendanceCorrection } from "./components/AttendanceCorrection";
import { LeaveApplication } from "./components/LeaveApplication";
import { PayslipViewing } from "./components/PayslipViewing";
import { Profile } from "./components/Profile";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Login,
  },
  {
    path: "/dashboard",
    Component: RootLayout,
    children: [
      { index: true, Component: Dashboard },

      // Super Admin modules
      { path: "user-management", Component: UserManagement },
      { path: "configurable-rates", Component: ConfigurableRates },
      { path: "system-maintenance", Component: SystemMaintenance },
      { path: "audit-log", Component: AuditLog },

      // HR modules
      { path: "employees", Component: Employees },
      { path: "dtr", Component: DTRManagement },
      { path: "attendance", Component: AttendanceVerification },
      { path: "leave", Component: LeaveManagement },
      { path: "allowances", Component: AllowancesManagement },
      { path: "payroll-computation", Component: PayrollComputation },
      { path: "payroll", Component: Payroll },
      { path: "reports", Component: Reports },
      { path: "payslip-generation", Component: PayslipGeneration },

      // Employee modules
      { path: "clock-in", Component: ClockIn },
      { path: "dtr-view", Component: DTRViewing },
      { path: "correction", Component: AttendanceCorrection },
      { path: "leave-application", Component: LeaveApplication },
      { path: "payslip", Component: PayslipViewing },
      { path: "profile", Component: Profile },
    ],
  },
  {
    path: "*",
    Component: NotFound,
  },
]);
