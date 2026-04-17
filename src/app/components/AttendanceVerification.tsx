import { CheckCircle, AlertTriangle, MapPin, Camera, Fingerprint, Eye, Clock, Users, X, Plus, Search, Calendar, Edit2, ClipboardList, Trash2, ChevronDown } from "lucide-react";
import { useState, useEffect } from "react";

type WorkType = "Office" | "WFH";
type AttendanceStatus = "Clocked In" | "Clocked Out" | "Not Clocked In";
type RecordStatus = "present" | "on leave";

interface TodayAttendance {
  employeeId: string;
  employeeName: string;
  department: string;
  workType: WorkType;
  clockInTime?: string;
  clockOutTime?: string;
  status: AttendanceStatus;
  hoursWorked?: number;
  photo?: string;
  location?: string;
}

interface AttendanceRecord {
  id: string;
  date: string;
  timeIn: string;
  timeOut: string;
  hoursWorked: number;
  status: RecordStatus;
  earnings: number;
}

interface LeaveRecord {
  id: string;
  dateRange: string;
  leaveType: string;
  description: string;
  days: number;
}

interface EmployeeAttendance {
  employeeId: string;
  employeeName: string;
  role: string;
  department: string;
  totalHours: number;
  daysWorked: number;
  records: (AttendanceRecord | LeaveRecord)[];
}

interface HistoricalAttendance {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  date: string;
  workType: WorkType;
  clockInTime: string;
  clockOutTime: string;
  hoursWorked: number;
}

interface CorrectionRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  requestDate: string;
  attendanceDate: string;
  currentClockIn: string;
  currentClockOut: string;
  requestedClockIn: string;
  requestedClockOut: string;
  reason: string;
  status: "Pending" | "Approved" | "Rejected";
}

interface ManualEntryForm {
  employeeId: string;
  date: string;
  clockInTime: string;
  clockOutTime: string;
  workType: WorkType;
  notes: string;
}

type TabType = "today" | "history" | "corrections";

const todayAttendanceData: TodayAttendance[] = [
  {
    employeeId: "EMP001",
    employeeName: "Sarah Johnson",
    department: "Engineering",
    workType: "Office",
    clockInTime: "08:00",
    clockOutTime: "17:30",
    status: "Clocked Out",
    hoursWorked: 9.5,
  },
  {
    employeeId: "EMP002",
    employeeName: "Michael Chen",
    department: "Marketing",
    workType: "WFH",
    clockInTime: "08:15",
    clockOutTime: "17:00",
    status: "Clocked Out",
    hoursWorked: 8.75,
    photo: "photo-url",
    location: "14.5995° N, 120.9842° E",
  },
  {
    employeeId: "EMP003",
    employeeName: "Emily Rodriguez",
    department: "Engineering",
    workType: "Office",
    clockInTime: "07:55",
    status: "Clocked In",
  },
  {
    employeeId: "EMP004",
    employeeName: "David Kim",
    department: "Sales",
    workType: "WFH",
    clockInTime: "09:00",
    status: "Clocked In",
    photo: "photo-url",
    location: "14.6091° N, 121.0223° E",
  },
  {
    employeeId: "EMP005",
    employeeName: "Jessica Taylor",
    department: "HR",
    workType: "Office",
    status: "Not Clocked In",
  },
];

const employeeAttendanceData: EmployeeAttendance[] = [
  {
    employeeId: "EMP001",
    employeeName: "Sarah Johnson",
    role: "Senior Developer",
    department: "Engineering",
    totalHours: 27.5,
    daysWorked: 3,
    records: [
      { id: "A001", date: "Apr 10, 2026", timeIn: "08:00", timeOut: "17:30", hoursWorked: 9.5, status: "present", earnings: 1425.00 },
      { id: "A002", date: "Apr 09, 2026", timeIn: "08:00", timeOut: "17:00", hoursWorked: 9.0, status: "present", earnings: 1350.00 },
      { id: "A003", date: "Apr 08, 2026", timeIn: "08:00", timeOut: "17:00", hoursWorked: 9.0, status: "present", earnings: 1350.00 },
    ],
  },
  {
    employeeId: "EMP002",
    employeeName: "Michael Chen",
    role: "Marketing Manager",
    department: "Marketing",
    totalHours: 18.0,
    daysWorked: 2,
    records: [
      { id: "A004", date: "Apr 09, 2026", timeIn: "08:15", timeOut: "17:15", hoursWorked: 9.0, status: "present", earnings: 1170.00 },
      { id: "A005", date: "Apr 08, 2026", timeIn: "08:00", timeOut: "17:00", hoursWorked: 9.0, status: "present", earnings: 1170.00 },
      { id: "L001", dateRange: "Apr 10 - Apr 12, 2026", leaveType: "vacation", description: "Family vacation (3 days)", days: 3 } as LeaveRecord,
    ],
  },
  {
    employeeId: "EMP003",
    employeeName: "Emily Rodriguez",
    role: "Product Designer",
    department: "Engineering",
    totalHours: 27.0,
    daysWorked: 3,
    records: [
      { id: "A006", date: "Apr 10, 2026", timeIn: "08:10", timeOut: "17:10", hoursWorked: 9.0, status: "present", earnings: 1230.00 },
      { id: "A007", date: "Apr 09, 2026", timeIn: "08:00", timeOut: "17:00", hoursWorked: 9.0, status: "present", earnings: 1230.00 },
      { id: "A008", date: "Apr 08, 2026", timeIn: "08:05", timeOut: "17:05", hoursWorked: 9.0, status: "present", earnings: 1230.00 },
    ],
  },
  {
    employeeId: "EMP004",
    employeeName: "David Kim",
    role: "Sales Representative",
    department: "Sales",
    totalHours: 18.5,
    daysWorked: 2,
    records: [
      { id: "A009", date: "Apr 10, 2026", timeIn: "09:00", timeOut: "18:30", hoursWorked: 9.5, status: "present", earnings: 975.00 },
      { id: "A010", date: "Apr 09, 2026", timeIn: "09:15", timeOut: "18:15", hoursWorked: 9.0, status: "present", earnings: 925.00 },
      { id: "L002", dateRange: "Apr 08, 2026", leaveType: "sick", description: "Medical appointment (1 day)", days: 1 } as LeaveRecord,
    ],
  },
];

const correctionRequestsData: CorrectionRequest[] = [
  {
    id: "CR001",
    employeeId: "EMP003",
    employeeName: "Emily Rodriguez",
    department: "Engineering",
    requestDate: "2026-04-11",
    attendanceDate: "2026-04-08",
    currentClockIn: "09:00",
    currentClockOut: "17:00",
    requestedClockIn: "08:00",
    requestedClockOut: "17:00",
    reason: "Forgot to clock in on time, biometric device was offline",
    status: "Pending",
  },
  {
    id: "CR002",
    employeeId: "EMP002",
    employeeName: "Michael Chen",
    department: "Marketing",
    requestDate: "2026-04-10",
    attendanceDate: "2026-04-07",
    currentClockIn: "08:00",
    currentClockOut: "16:00",
    requestedClockIn: "08:00",
    requestedClockOut: "18:00",
    reason: "Forgot to clock out, worked overtime until 6 PM",
    status: "Pending",
  },
  {
    id: "CR003",
    employeeId: "EMP001",
    employeeName: "Sarah Johnson",
    department: "Engineering",
    requestDate: "2026-04-09",
    attendanceDate: "2026-04-05",
    currentClockIn: "08:00",
    currentClockOut: "17:00",
    requestedClockIn: "07:45",
    requestedClockOut: "17:00",
    reason: "Arrived early but biometric did not register",
    status: "Approved",
  },
];

export function AttendanceVerification() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [activeTab, setActiveTab] = useState<TabType>("today");
  const [showPhotoModal, setShowPhotoModal] = useState(false);
  const [showInfoModal, setShowInfoModal] = useState(false);
  const [showManualEntryModal, setShowManualEntryModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<TodayAttendance | null>(null);
  const [selectedRecord, setSelectedRecord] = useState<AttendanceRecord | null>(null);
  const [employeeFilter, setEmployeeFilter] = useState("all");
  const [monthFilter, setMonthFilter] = useState("april-2026");
  const [manualEntryForm, setManualEntryForm] = useState<ManualEntryForm>({
    employeeId: "",
    date: "",
    clockInTime: "",
    clockOutTime: "",
    workType: "Office",
    notes: "",
  });
  const [editForm, setEditForm] = useState({
    timeIn: "",
    timeOut: "",
  });

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const filteredEmployeeAttendance = employeeAttendanceData.filter((emp) => {
    return employeeFilter === "all" || emp.employeeId === employeeFilter;
  });

  const pendingCorrections = correctionRequestsData.filter((r) => r.status === "Pending").length;

  const handleViewPhoto = (employee: TodayAttendance) => {
    setSelectedEmployee(employee);
    setShowPhotoModal(true);
  };

  const handleViewInfo = (employee: TodayAttendance) => {
    setSelectedEmployee(employee);
    setShowInfoModal(true);
  };

  const handleManualEntry = () => {
    console.log("Manual DTR Entry:", manualEntryForm);
    setShowManualEntryModal(false);
    setManualEntryForm({
      employeeId: "",
      date: "",
      clockInTime: "",
      clockOutTime: "",
      workType: "Office",
      notes: "",
    });
  };

  const handleCorrectionDecision = (id: string, decision: "Approved" | "Rejected") => {
    console.log(`Correction request ${id} ${decision}`);
  };

  const handleEditRecord = (record: AttendanceRecord) => {
    setSelectedRecord(record);
    setEditForm({
      timeIn: record.timeIn,
      timeOut: record.timeOut,
    });
    setShowEditModal(true);
  };

  const handleSaveEdit = () => {
    console.log("Saving edit:", editForm);
    setShowEditModal(false);
    setSelectedRecord(null);
  };

  const handleDeleteRecord = (recordId: string) => {
    if (confirm("Are you sure you want to delete this attendance record?")) {
      console.log("Deleting record:", recordId);
    }
  };

  const isLeaveRecord = (record: AttendanceRecord | LeaveRecord): record is LeaveRecord => {
    return 'dateRange' in record;
  };

  const clockedIn = todayAttendanceData.filter((e) => e.status === "Clocked In").length;
  const clockedOut = todayAttendanceData.filter((e) => e.status === "Clocked Out").length;
  const notClockedIn = todayAttendanceData.filter((e) => e.status === "Not Clocked In").length;

  return (
    <div className="py-6 px-4 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">Attendance Verification</h1>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            Real-time attendance tracking, historical records, and correction requests
          </p>
        </div>
        <button
          onClick={() => setShowManualEntryModal(true)}
          className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium gap-2 transition-colors"
        >
          <Plus className="h-4 w-4" /> Manual DTR Entry
        </button>
      </div>

      {/* Current Date/Time Display */}
      <div className="mb-6 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border border-blue-200 dark:border-blue-800/50 rounded-lg p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Clock className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            <div>
              <p className="text-sm font-medium text-gray-900 dark:text-white">Current Date & Time</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">Real-time tracking</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400 font-mono">
              {currentTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
            </p>
            <p className="text-sm text-gray-700 dark:text-gray-300">
              {currentTime.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 dark:border-gray-700 mb-6">
        <nav className="flex gap-0">
          <button
            onClick={() => setActiveTab("today")}
            className={`px-5 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === "today"
                ? "border-blue-500 text-blue-600 dark:text-blue-400"
                : "border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
            }`}
          >
            Today's Attendance
          </button>
          <button
            onClick={() => setActiveTab("history")}
            className={`px-5 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === "history"
                ? "border-blue-500 text-blue-600 dark:text-blue-400"
                : "border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
            }`}
          >
            Attendance History
          </button>
          <button
            onClick={() => setActiveTab("corrections")}
            className={`flex items-center gap-2 px-5 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === "corrections"
                ? "border-blue-500 text-blue-600 dark:text-blue-400"
                : "border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
            }`}
          >
            Correction Requests
            {pendingCorrections > 0 && (
              <span className="px-1.5 py-0.5 bg-red-500 text-white text-xs rounded-full font-medium">
                {pendingCorrections}
              </span>
            )}
          </button>
        </nav>
      </div>

      {/* Today's Attendance */}
      {activeTab === "today" && (
        <>
          {/* Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
              <p className="text-xs text-gray-500 dark:text-gray-400">Total Employees</p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">{todayAttendanceData.length}</p>
            </div>
            <div className="bg-green-50 dark:bg-green-900/10 rounded-lg border border-green-200 dark:border-green-800/50 p-4">
              <p className="text-xs text-green-600 dark:text-green-400">Clocked In</p>
              <p className="text-2xl font-semibold text-green-700 dark:text-green-400">{clockedIn}</p>
            </div>
            <div className="bg-blue-50 dark:bg-blue-900/10 rounded-lg border border-blue-200 dark:border-blue-800/50 p-4">
              <p className="text-xs text-blue-600 dark:text-blue-400">Clocked Out</p>
              <p className="text-2xl font-semibold text-blue-700 dark:text-blue-400">{clockedOut}</p>
            </div>
            <div className="bg-red-50 dark:bg-red-900/10 rounded-lg border border-red-200 dark:border-red-800/50 p-4">
              <p className="text-xs text-red-600 dark:text-red-400">Not Clocked In</p>
              <p className="text-2xl font-semibold text-red-700 dark:text-red-400">{notClockedIn}</p>
            </div>
          </div>

          {/* Today's Table */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-100 dark:divide-gray-700">
                <thead className="bg-gray-50 dark:bg-gray-700/50">
                  <tr>
                    {["Employee", "Department", "Work Type", "Clock In", "Clock Out", "Hours Worked", "Status", "Actions"].map((h) => (
                      <th key={h} className="px-5 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                  {todayAttendanceData.map((emp) => (
                    <tr key={emp.employeeId} className="hover:bg-gray-50 dark:hover:bg-gray-700/30">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="h-9 w-9 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-sm">
                            {emp.employeeName.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-900 dark:text-white">{emp.employeeName}</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">{emp.employeeId}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-sm text-gray-700 dark:text-gray-300">{emp.department}</td>
                      <td className="px-5 py-4">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                          emp.workType === "Office"
                            ? "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400"
                            : "bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-400"
                        }`}>
                          {emp.workType === "Office" ? <Fingerprint className="h-3 w-3" /> : <MapPin className="h-3 w-3" />}
                          {emp.workType}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-sm font-mono text-gray-900 dark:text-white">
                        {emp.clockInTime || "—"}
                      </td>
                      <td className="px-5 py-4 text-sm font-mono text-gray-900 dark:text-white">
                        {emp.clockOutTime || "—"}
                      </td>
                      <td className="px-5 py-4 text-sm font-medium text-gray-900 dark:text-white">
                        {emp.hoursWorked ? `${emp.hoursWorked.toFixed(2)} hrs` : "—"}
                      </td>
                      <td className="px-5 py-4">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                          emp.status === "Clocked Out"
                            ? "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400"
                            : emp.status === "Clocked In"
                            ? "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400"
                            : "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400"
                        }`}>
                          {emp.status === "Clocked In" && <span className="h-1.5 w-1.5 rounded-full bg-green-500 mr-1.5 animate-pulse"></span>}
                          {emp.status}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          {emp.workType === "WFH" && emp.photo && (
                            <button
                              onClick={() => handleViewPhoto(emp)}
                              className="p-1.5 text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/20 rounded-md"
                              title="View Photo"
                            >
                              <Camera className="h-4 w-4" />
                            </button>
                          )}
                          <button
                            onClick={() => handleViewInfo(emp)}
                            className="p-1.5 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-md"
                            title="View All Info"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* Attendance History */}
      {activeTab === "history" && (
        <>
          {/* Filter Section */}
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4 mb-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Search Employee
                </label>
                <div className="relative">
                  <Users className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                  <select
                    value={employeeFilter}
                    onChange={(e) => setEmployeeFilter(e.target.value)}
                    className="pl-9 pr-8 block w-full py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm appearance-none"
                  >
                    <option value="all">All Employees</option>
                    {employeeAttendanceData.map((emp) => (
                      <option key={emp.employeeId} value={emp.employeeId}>
                        {emp.employeeName}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-2.5 h-4 w-4 text-gray-400 pointer-events-none" />
                </div>
              </div>
              <div className="flex-1">
                <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Period
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                  <select
                    value={monthFilter}
                    onChange={(e) => setMonthFilter(e.target.value)}
                    className="pl-9 pr-8 block w-full py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm appearance-none"
                  >
                    <option value="april-2026">April 2026</option>
                    <option value="april-1-15-2026">April 1-15, 2026</option>
                    <option value="april-16-30-2026">April 16-30, 2026</option>
                    <option value="march-2026">March 2026</option>
                    <option value="march-1-15-2026">March 1-15, 2026</option>
                    <option value="march-16-31-2026">March 16-31, 2026</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-2.5 h-4 w-4 text-gray-400 pointer-events-none" />
                </div>
              </div>
            </div>
          </div>

          {/* Employee Attendance Cards */}
          <div className="space-y-6">
            {filteredEmployeeAttendance.map((employee) => (
              <div
                key={employee.employeeId}
                className="bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden"
              >
                {/* Employee Header */}
                <div className="bg-white dark:bg-gray-800 px-5 py-4 flex items-center justify-between border-b border-gray-200 dark:border-gray-700">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white font-bold">
                      {employee.employeeName.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">{employee.employeeName}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {employee.role} • {employee.department}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{employee.totalHours.toFixed(1)}h</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{employee.daysWorked} days worked</p>
                  </div>
                </div>

                {/* Attendance Records Table */}
                <div className="overflow-x-auto">
                  <table className="min-w-full">
                    <thead className="bg-gray-100 dark:bg-gray-700/50">
                      <tr>
                        {["Date", "Time In", "Time Out", "Hours Worked", "Status", "Earnings", "Actions"].map((h) => (
                          <th key={h} className="px-4 py-3 text-left text-xs font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-100 dark:divide-gray-700">
                      {employee.records.map((record) => {
                        if (isLeaveRecord(record)) {
                          return (
                            <tr key={record.id} className="bg-blue-50/30 dark:bg-blue-900/10">
                              <td className="px-4 py-3 text-sm font-medium text-gray-900 dark:text-white" colSpan={3}>
                                {record.dateRange}
                              </td>
                              <td className="px-4 py-3">
                                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400 capitalize">
                                  {record.leaveType}
                                </span>
                              </td>
                              <td className="px-4 py-3">
                                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400">
                                  on leave
                                </span>
                              </td>
                              <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400 italic" colSpan={2}>
                                {record.description}
                              </td>
                            </tr>
                          );
                        } else {
                          return (
                            <tr key={record.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30">
                              <td className="px-4 py-3 text-sm text-gray-900 dark:text-white">{record.date}</td>
                              <td className="px-4 py-3 text-sm font-mono text-gray-700 dark:text-gray-300">{record.timeIn}</td>
                              <td className="px-4 py-3 text-sm font-mono text-gray-700 dark:text-gray-300">{record.timeOut}</td>
                              <td className="px-4 py-3 text-sm font-medium text-gray-900 dark:text-white">
                                {record.hoursWorked.toFixed(1)}h
                              </td>
                              <td className="px-4 py-3">
                                <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                                  record.status === "present"
                                    ? "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400"
                                    : "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400"
                                }`}>
                                  {record.status}
                                </span>
                              </td>
                              <td className="px-4 py-3 text-sm font-medium text-gray-900 dark:text-white">
                                ₱{record.earnings.toFixed(2)}
                              </td>
                              <td className="px-4 py-3">
                                <div className="flex items-center gap-2">
                                  <button
                                    onClick={() => handleEditRecord(record)}
                                    className="p-1.5 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-md"
                                    title="Edit"
                                  >
                                    <Edit2 className="h-4 w-4" />
                                  </button>
                                  <button
                                    onClick={() => handleDeleteRecord(record.id)}
                                    className="p-1.5 text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md"
                                    title="Delete"
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        }
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>

          {filteredEmployeeAttendance.length === 0 && (
            <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
              <Users className="h-12 w-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-500 dark:text-gray-400">No employee attendance records found.</p>
            </div>
          )}
        </>
      )}

      {/* Correction Requests */}
      {activeTab === "corrections" && (
        <div className="space-y-4">
          {correctionRequestsData.map((request) => (
            <div
              key={request.id}
              className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="h-10 w-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-sm">
                      {request.employeeName.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">{request.employeeName}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{request.department} · {request.employeeId}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Attendance Date</p>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{request.attendanceDate}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Request Date</p>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{request.requestDate}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                    <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-3">
                      <p className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-2">Current Record</p>
                      <div className="space-y-1 text-sm">
                        <p className="text-gray-600 dark:text-gray-400">Clock In: <span className="font-mono text-gray-900 dark:text-white">{request.currentClockIn}</span></p>
                        <p className="text-gray-600 dark:text-gray-400">Clock Out: <span className="font-mono text-gray-900 dark:text-white">{request.currentClockOut}</span></p>
                      </div>
                    </div>
                    <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3">
                      <p className="text-xs font-medium text-blue-700 dark:text-blue-400 mb-2">Requested Correction</p>
                      <div className="space-y-1 text-sm">
                        <p className="text-blue-600 dark:text-blue-400">Clock In: <span className="font-mono text-blue-900 dark:text-blue-300">{request.requestedClockIn}</span></p>
                        <p className="text-blue-600 dark:text-blue-400">Clock Out: <span className="font-mono text-blue-900 dark:text-blue-300">{request.requestedClockOut}</span></p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-3">
                    <p className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Reason</p>
                    <p className="text-sm text-gray-900 dark:text-white italic">"{request.reason}"</p>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <span className={`px-3 py-1.5 rounded-full text-xs font-medium text-center ${
                    request.status === "Pending"
                      ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-400"
                      : request.status === "Approved"
                      ? "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400"
                      : "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400"
                  }`}>
                    {request.status}
                  </span>
                  {request.status === "Pending" && (
                    <div className="flex flex-col gap-2">
                      <button
                        onClick={() => handleCorrectionDecision(request.id, "Approved")}
                        className="inline-flex items-center justify-center gap-1 px-3 py-2 bg-green-600 hover:bg-green-700 text-white rounded-md text-xs font-medium"
                      >
                        <CheckCircle className="h-3.5 w-3.5" /> Approve
                      </button>
                      <button
                        onClick={() => handleCorrectionDecision(request.id, "Rejected")}
                        className="inline-flex items-center justify-center gap-1 px-3 py-2 bg-red-100 hover:bg-red-200 text-red-700 dark:bg-red-900/40 dark:hover:bg-red-900/60 dark:text-red-400 rounded-md text-xs font-medium"
                      >
                        <AlertTriangle className="h-3.5 w-3.5" /> Reject
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}

          {correctionRequestsData.length === 0 && (
            <div className="text-center py-12 text-gray-500 dark:text-gray-400">
              No correction requests found.
            </div>
          )}
        </div>
      )}

      {/* Photo Modal (WFH) */}
      {showPhotoModal && selectedEmployee && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-2xl w-full">
            <div className="border-b border-gray-200 dark:border-gray-700 px-6 py-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">WFH Verification Photo</h2>
              <button
                onClick={() => setShowPhotoModal(false)}
                className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md"
              >
                <X className="h-5 w-5 text-gray-500 dark:text-gray-400" />
              </button>
            </div>
            <div className="p-6">
              <div className="mb-4">
                <p className="text-sm font-medium text-gray-900 dark:text-white">{selectedEmployee.employeeName}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{selectedEmployee.employeeId} · Clock In: {selectedEmployee.clockInTime}</p>
              </div>
              <div className="aspect-video bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center mb-4">
                <Camera className="h-16 w-16 text-gray-400" />
                <p className="ml-3 text-gray-500 dark:text-gray-400">Photo Preview</p>
              </div>
              {selectedEmployee.location && (
                <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800/50 rounded-lg p-3">
                  <p className="text-xs font-medium text-blue-700 dark:text-blue-400 mb-1">GPS Location</p>
                  <p className="text-sm text-blue-900 dark:text-blue-300 font-mono">{selectedEmployee.location}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Attendance Info Modal */}
      {showInfoModal && selectedEmployee && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-xl w-full">
            <div className="border-b border-gray-200 dark:border-gray-700 px-6 py-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Attendance Details</h2>
              <button
                onClick={() => setShowInfoModal(false)}
                className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md"
              >
                <X className="h-5 w-5 text-gray-500 dark:text-gray-400" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center gap-3 pb-4 border-b border-gray-200 dark:border-gray-700">
                <div className="h-12 w-12 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
                  {selectedEmployee.employeeName.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                </div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">{selectedEmployee.employeeName}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{selectedEmployee.department} · {selectedEmployee.employeeId}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Work Type</p>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{selectedEmployee.workType}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Status</p>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{selectedEmployee.status}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Clock In Time</p>
                  <p className="text-sm font-mono font-medium text-gray-900 dark:text-white">{selectedEmployee.clockInTime || "—"}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Clock Out Time</p>
                  <p className="text-sm font-mono font-medium text-gray-900 dark:text-white">{selectedEmployee.clockOutTime || "—"}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Hours Worked</p>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    {selectedEmployee.hoursWorked ? `${selectedEmployee.hoursWorked.toFixed(2)} hours` : "In Progress"}
                  </p>
                </div>
              </div>

              {selectedEmployee.location && (
                <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800/50 rounded-lg p-3">
                  <p className="text-xs font-medium text-blue-700 dark:text-blue-400 mb-1">GPS Location (WFH)</p>
                  <p className="text-sm text-blue-900 dark:text-blue-300 font-mono">{selectedEmployee.location}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Manual DTR Entry Modal */}
      {showManualEntryModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-lg w-full">
            <div className="border-b border-gray-200 dark:border-gray-700 px-6 py-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Manual DTR Entry</h2>
              <button
                onClick={() => setShowManualEntryModal(false)}
                className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md"
              >
                <X className="h-5 w-5 text-gray-500 dark:text-gray-400" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Employee ID <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={manualEntryForm.employeeId}
                  onChange={(e) => setManualEntryForm({ ...manualEntryForm, employeeId: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
                  placeholder="EMP001"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Date <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  value={manualEntryForm.date}
                  onChange={(e) => setManualEntryForm({ ...manualEntryForm, date: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Clock In Time <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="time"
                    value={manualEntryForm.clockInTime}
                    onChange={(e) => setManualEntryForm({ ...manualEntryForm, clockInTime: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Clock Out Time <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="time"
                    value={manualEntryForm.clockOutTime}
                    onChange={(e) => setManualEntryForm({ ...manualEntryForm, clockOutTime: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Work Type <span className="text-red-500">*</span>
                </label>
                <select
                  value={manualEntryForm.workType}
                  onChange={(e) => setManualEntryForm({ ...manualEntryForm, workType: e.target.value as WorkType })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
                >
                  <option value="Office">Office</option>
                  <option value="WFH">WFH</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Notes
                </label>
                <textarea
                  value={manualEntryForm.notes}
                  onChange={(e) => setManualEntryForm({ ...manualEntryForm, notes: e.target.value })}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
                  placeholder="Reason for manual entry..."
                />
              </div>
            </div>
            <div className="bg-gray-50 dark:bg-gray-700/50 border-t border-gray-200 dark:border-gray-700 px-6 py-4 flex justify-end gap-3">
              <button
                onClick={() => setShowManualEntryModal(false)}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-600"
              >
                Cancel
              </button>
              <button
                onClick={handleManualEntry}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium"
              >
                Submit Entry
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Attendance Record Modal */}
      {showEditModal && selectedRecord && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full">
            <div className="border-b border-gray-200 dark:border-gray-700 px-6 py-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Edit Attendance Record</h2>
              <button
                onClick={() => setShowEditModal(false)}
                className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md"
              >
                <X className="h-5 w-5 text-gray-500 dark:text-gray-400" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-3 mb-4">
                <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Date</p>
                <p className="text-sm font-medium text-gray-900 dark:text-white">{selectedRecord.date}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Time In <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="time"
                    value={editForm.timeIn}
                    onChange={(e) => setEditForm({ ...editForm, timeIn: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Time Out <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="time"
                    value={editForm.timeOut}
                    onChange={(e) => setEditForm({ ...editForm, timeOut: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
                  />
                </div>
              </div>
            </div>
            <div className="bg-gray-50 dark:bg-gray-700/50 border-t border-gray-200 dark:border-gray-700 px-6 py-4 flex justify-end gap-3">
              <button
                onClick={() => setShowEditModal(false)}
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
