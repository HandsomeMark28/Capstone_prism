import React, { createContext, useContext, useState, useEffect } from "react";

export type LeaveStatus = "Pending" | "Approved" | "Rejected";

export interface LeaveApp {
  id: string;
  employee: string;
  dept: string;
  type: string;
  from: string;
  to: string;
  days: number;
  reason: string;
  status: LeaveStatus;
  filed: string;
}

export interface Employee {
  id: string;
  name: string;
  dept: string;
  role: string;
  status: string;
  netPay?: number;
  email?: string;
  phone?: string;
  position?: string;
  salary?: number;
  firstName?: string;
  lastName?: string;
  middleName?: string;
  address?: string;
  gender?: string;
  birthDate?: string;
  hireDate?: string;
  employmentType?: string;
  sssNumber?: string;
  philhealthNumber?: string;
  pagibigNumber?: string;
  birTin?: string;
}

interface AppContextType {
  leaveApps: LeaveApp[];
  setLeaveApps: React.Dispatch<React.SetStateAction<LeaveApp[]>>;
  employees: Employee[];
  setEmployees: React.Dispatch<React.SetStateAction<Employee[]>>;
  addLeaveApp: (app: Omit<LeaveApp, "id" | "status" | "filed">) => void;
  updateLeaveStatus: (id: string, status: LeaveStatus) => void;
}

const defaultLeaveApps: LeaveApp[] = [
  { id: "LV001", employee: "Maria Santos", dept: "HR", type: "Sick Leave", from: "2026-03-28", to: "2026-03-29", days: 2, reason: "Medical consultation and rest", status: "Pending", filed: "2026-03-27" },
  { id: "LV002", employee: "Juan Dela Cruz", dept: "Engineering", type: "Vacation Leave", from: "2026-04-01", to: "2026-04-05", days: 5, reason: "Family vacation", status: "Pending", filed: "2026-03-26" },
];

const defaultEmployees: Employee[] = [
  { id: "EMP001", name: "Maria Santos", dept: "HR", role: "HR Admin", status: "Active", netPay: 21412.5 },
  { id: "EMP002", name: "Juan Dela Cruz", dept: "Engineering", role: "Employee", status: "Active", netPay: 16050 },
];

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [leaveApps, setLeaveApps] = useState<LeaveApp[]>(() => {
    const saved = localStorage.getItem("prism_leaveApps");
    return saved ? JSON.parse(saved) : defaultLeaveApps;
  });

  const [employees, setEmployees] = useState<Employee[]>(() => {
    const saved = localStorage.getItem("prism_employees");
    return saved ? JSON.parse(saved) : defaultEmployees;
  });

  useEffect(() => {
    localStorage.setItem("prism_leaveApps", JSON.stringify(leaveApps));
  }, [leaveApps]);

  useEffect(() => {
    localStorage.setItem("prism_employees", JSON.stringify(employees));
  }, [employees]);

  const addLeaveApp = (app: Omit<LeaveApp, "id" | "status" | "filed">) => {
    const newApp: LeaveApp = {
      ...app,
      id: `LV${Math.floor(Math.random() * 1000).toString().padStart(3, "0")}`,
      status: "Pending",
      filed: new Date().toISOString().split("T")[0],
    };
    setLeaveApps((prev) => [newApp, ...prev]);
  };

  const updateLeaveStatus = (id: string, status: LeaveStatus) => {
    setLeaveApps((prev) => prev.map((app) => app.id === id ? { ...app, status } : app));
  };

  return (
    <AppContext.Provider value={{ leaveApps, setLeaveApps, employees, setEmployees, addLeaveApp, updateLeaveStatus }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
