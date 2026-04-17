import { Timer, MapPin, Camera, Fingerprint, CheckCircle, LogIn, LogOut } from "lucide-react";
import { useState, useEffect } from "react";

type WorkType = "Office" | "Remote";

const recentLogs = [
  { date: "Mar 26, 2026 (Wed)", timeIn: "07:58 AM", timeOut: "05:02 PM", hours: "9h 04m", status: "Complete" },
  { date: "Mar 25, 2026 (Tue)", timeIn: "08:15 AM", timeOut: "05:00 PM", hours: "8h 45m", status: "Late" },
  { date: "Mar 24, 2026 (Mon)", timeIn: "07:55 AM", timeOut: "05:01 PM", hours: "9h 06m", status: "Complete" },
];

export function ClockIn() {
  const [now, setNow] = useState(new Date());
  const [workType, setWorkType] = useState<WorkType>("Office");
  const [clockedIn, setClockedIn] = useState(false);
  const [clockInTime, setClockInTime] = useState<Date | null>(null);
  const [gpsGranted, setGpsGranted] = useState(false);
  const [cameraGranted, setCameraGranted] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (d: Date) =>
    d.toLocaleTimeString("en-PH", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true });

  const formatDate = (d: Date) =>
    d.toLocaleDateString("en-PH", { weekday: "long", year: "numeric", month: "long", day: "numeric" });

  const elapsed = clockInTime
    ? Math.floor((now.getTime() - clockInTime.getTime()) / 1000)
    : 0;
  const elapsedStr = `${String(Math.floor(elapsed / 3600)).padStart(2, "0")}:${String(Math.floor((elapsed % 3600) / 60)).padStart(2, "0")}:${String(elapsed % 60).padStart(2, "0")}`;

  const handleClockIn = () => {
    if (workType === "Remote" && (!gpsGranted || !cameraGranted)) return;
    setClockedIn(true);
    setClockInTime(new Date());
  };

  const handleClockOut = () => {
    setClockedIn(false);
    setClockInTime(null);
  };

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Clock In / Clock Out</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Record your daily attendance via biometric device or GPS + selfie capture</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
        {/* Clock Panel */}
        <div className="space-y-6">
          {/* Live Clock */}
          <div className={`relative overflow-hidden rounded-2xl p-8 text-center shadow-lg transition-all duration-500 ${
            clockedIn
              ? "bg-gradient-to-br from-emerald-500 to-emerald-700 shadow-emerald-600/20"
              : "bg-gradient-to-br from-slate-800 to-slate-900 dark:from-slate-900 dark:to-slate-950 shadow-slate-900/20"
          }`}>
            <div className="absolute top-0 right-0 -mt-4 -mr-4 h-32 w-32 bg-white opacity-10 rounded-full blur-2xl pointer-events-none"></div>
            <p className="text-white/70 text-sm font-medium tracking-wide mb-2 uppercase">{formatDate(now)}</p>
            <p className="text-white text-5xl sm:text-6xl font-bold font-mono tracking-wider mb-2 drop-shadow-md">{formatTime(now)}</p>
            
            <div className={`mt-6 transition-all duration-500 ${clockedIn && clockInTime ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 h-0'}`}>
              {clockedIn && clockInTime && (
                <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 inline-block min-w-[200px] border border-white/20">
                  <p className="text-emerald-50 text-xs uppercase tracking-wider mb-1">Session Active</p>
                  <p className="text-white font-medium text-sm mb-1.5">Time In: {formatTime(clockInTime)}</p>
                  <div className="flex items-center justify-center gap-2 text-emerald-100 text-xl font-mono font-semibold">
                    <Timer className="h-5 w-5 animate-pulse" />
                    {elapsedStr}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Work Type */}
          {!clockedIn && (
            <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6">
              <p className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Select Work Setup</p>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setWorkType("Office")}
                  className={`flex flex-col items-center justify-center gap-3 p-5 rounded-xl border-2 transition-all duration-200 ${
                    workType === "Office"
                      ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 shadow-sm"
                      : "border-slate-200 dark:border-slate-700/50 hover:border-emerald-200 dark:hover:border-emerald-800/50 hover:bg-slate-50 dark:hover:bg-slate-800/50"
                  }`}
                >
                  <div className={`p-3 rounded-full ${workType === "Office" ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400" : "bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500"}`}>
                    <Fingerprint className="h-6 w-6" />
                  </div>
                  <div className="text-center">
                    <span className={`block text-sm font-semibold ${workType === "Office" ? "text-emerald-700 dark:text-emerald-400" : "text-slate-700 dark:text-slate-300"}`}>Office-Based</span>
                    <span className={`block text-[10px] uppercase tracking-wider mt-1 ${workType === "Office" ? "text-emerald-600/70 dark:text-emerald-400/70" : "text-slate-400"}`}>Biometric Device</span>
                  </div>
                </button>
                
                <button
                  onClick={() => setWorkType("Remote")}
                  className={`flex flex-col items-center justify-center gap-3 p-5 rounded-xl border-2 transition-all duration-200 ${
                    workType === "Remote"
                      ? "border-blue-500 bg-blue-50 dark:bg-blue-500/10 shadow-sm"
                      : "border-slate-200 dark:border-slate-700/50 hover:border-blue-200 dark:hover:border-blue-800/50 hover:bg-slate-50 dark:hover:bg-slate-800/50"
                  }`}
                >
                  <div className={`p-3 rounded-full ${workType === "Remote" ? "bg-blue-100 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400" : "bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500"}`}>
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div className="text-center">
                    <span className={`block text-sm font-semibold ${workType === "Remote" ? "text-blue-700 dark:text-blue-400" : "text-slate-700 dark:text-slate-300"}`}>Remote / WFH</span>
                    <span className={`block text-[10px] uppercase tracking-wider mt-1 ${workType === "Remote" ? "text-blue-600/70 dark:text-blue-400/70" : "text-slate-400"}`}>GPS & Selfie</span>
                  </div>
                </button>
              </div>
            </div>
          )}

          {/* Remote: GPS + Camera */}
          {workType === "Remote" && !clockedIn && (
            <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
                <p className="text-sm font-semibold text-slate-900 dark:text-white">Verification Requirements</p>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl shadow-sm">
                  <div className="flex items-center gap-3.5">
                    <div className="p-2 rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900 dark:text-white">Location Access</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Required for remote verification</p>
                    </div>
                  </div>
                  {gpsGranted ? (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20 dark:bg-emerald-500/10 dark:text-emerald-400 dark:ring-emerald-500/20">
                      <CheckCircle className="h-3.5 w-3.5" /> Granted
                    </span>
                  ) : (
                    <button onClick={() => setGpsGranted(true)} className="text-xs px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:hover:bg-slate-100 dark:text-slate-900 rounded-lg font-medium transition-colors">
                      Allow
                    </button>
                  )}
                </div>
                
                <div className="flex items-center justify-between p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl shadow-sm">
                  <div className="flex items-center gap-3.5">
                    <div className="p-2 rounded-lg bg-purple-50 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400">
                      <Camera className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900 dark:text-white">Camera Access</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Photo proof of attendance</p>
                    </div>
                  </div>
                  {cameraGranted ? (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20 dark:bg-emerald-500/10 dark:text-emerald-400 dark:ring-emerald-500/20">
                      <CheckCircle className="h-3.5 w-3.5" /> Granted
                    </span>
                  ) : (
                    <button onClick={() => setCameraGranted(true)} className="text-xs px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:hover:bg-slate-100 dark:text-slate-900 rounded-lg font-medium transition-colors">
                      Allow
                    </button>
                  )}
                </div>

                {gpsGranted && cameraGranted && (
                  <div className="mt-4 relative overflow-hidden rounded-xl border-2 border-dashed border-emerald-300 dark:border-emerald-700/50 bg-slate-50 dark:bg-slate-800/30 h-40 flex items-center justify-center group">
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent z-0"></div>
                    <div className="text-center relative z-10">
                      <div className="mx-auto h-12 w-12 rounded-full bg-white dark:bg-slate-800 flex items-center justify-center shadow-sm mb-3">
                        <Camera className="h-6 w-6 text-slate-400 dark:text-slate-500" />
                      </div>
                      <p className="text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Ready for capture</p>
                      <p className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 bg-white/80 dark:bg-slate-900/80 px-2 py-0.5 rounded backdrop-blur-sm inline-block">
                        📍 14.5995° N, 120.9842° E
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Clock In / Out Button */}
          {workType === "Office" ? (
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-8 text-center flex flex-col items-center justify-center">
              <div className="h-16 w-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-4">
                <Fingerprint className="h-8 w-8 text-slate-400" />
              </div>
              <p className="text-sm font-medium text-slate-900 dark:text-white mb-2">Awaiting Biometric Scan</p>
              <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs mx-auto mb-6">Proceed to the ZKTeco biometric device near the entrance to scan your fingerprint.</p>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-50 text-amber-700 border border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-800/30 rounded-lg text-xs font-medium animate-pulse">
                <div className="h-1.5 w-1.5 bg-amber-500 rounded-full"></div>
                Device Ready
              </div>
            </div>
          ) : (
            <button
              onClick={clockedIn ? handleClockOut : handleClockIn}
              disabled={!clockedIn && (!gpsGranted || !cameraGranted)}
              className={`w-full py-4 rounded-xl text-white font-semibold flex items-center justify-center gap-3 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm ${
                clockedIn
                  ? "bg-red-600 hover:bg-red-700 focus:ring-4 focus:ring-red-600/20"
                  : "bg-emerald-600 hover:bg-emerald-700 focus:ring-4 focus:ring-emerald-600/20"
              }`}
            >
              {clockedIn ? <><LogOut className="h-5 w-5" /> End Shift (Clock Out)</> : <><LogIn className="h-5 w-5" /> Start Shift (Clock In)</>}
            </button>
          )}
        </div>

        {/* Recent Logs */}
        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col h-full">
          <div className="px-6 py-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <h2 className="font-semibold text-slate-900 dark:text-white">Recent Attendance</h2>
            <button className="text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300">View DTR</button>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-800 flex-1">
            {recentLogs.map((log, i) => (
              <div key={i} className="p-6 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">{log.date}</p>
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium ring-1 ring-inset ${
                    log.status === "Complete" 
                      ? "bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-500/10 dark:text-emerald-400 dark:ring-emerald-500/20"
                      : "bg-amber-50 text-amber-700 ring-amber-600/20 dark:bg-amber-500/10 dark:text-amber-400 dark:ring-amber-500/20"
                  }`}>
                    {log.status === "Complete" && <CheckCircle className="h-3 w-3 mr-1.5" />}
                    {log.status}
                  </span>
                </div>
                
                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-3 border border-slate-100 dark:border-slate-700/50">
                    <p className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-1.5"><LogIn className="h-3 w-3" /> In</p>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">{log.timeIn}</p>
                  </div>
                  <div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-3 border border-slate-100 dark:border-slate-700/50">
                    <p className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-1.5"><LogOut className="h-3 w-3" /> Out</p>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">{log.timeOut}</p>
                  </div>
                  <div className="bg-blue-50 dark:bg-blue-500/10 rounded-lg p-3 border border-blue-100 dark:border-blue-800/30">
                    <p className="text-[10px] font-semibold text-blue-600/70 dark:text-blue-400/70 uppercase tracking-wider mb-1 flex items-center gap-1.5"><Timer className="h-3 w-3" /> Total</p>
                    <p className="text-sm font-bold text-blue-700 dark:text-blue-400">{log.hours}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="px-6 py-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/30 rounded-b-xl">
            <p className="text-xs text-center text-slate-500 dark:text-slate-400 font-medium">Showing your last 3 attendance records</p>
          </div>
        </div>
      </div>
    </div>
  );
}
