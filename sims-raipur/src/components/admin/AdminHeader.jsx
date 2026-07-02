import { useEffect, useState } from "react";
import { FaBell, FaSearch, FaUserCircle } from "react-icons/fa";

export default function AdminHeader({ title = "Dashboard" }) {
  const [currentDate, setCurrentDate] = useState("");

  useEffect(() => {
    // क्लाइंट-साइड रेंडरिंग सिंक (Hydration Match के लिए बेहतर)
    const today = new Date().toLocaleDateString("en-IN", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
    setCurrentDate(today);
  }, []);

  return (
    <header className="mb-6 flex flex-col gap-4 rounded-2xl border border-slate-100 bg-white p-5 sm:p-6 shadow-sm md:flex-row md:items-center md:justify-between font-sans">
      
      {/* Left Area: Context & Dynamic Date Ticker */}
      <div>
        <h1 className="text-xl sm:text-2xl md:text-3xl font-black text-slate-900 tracking-tight transition-all">
          {title}
        </h1>
        {currentDate && (
          <p className="mt-1 text-xs sm:text-sm font-medium text-slate-400">
            {currentDate}
          </p>
        )}
      </div>

      {/* Right Area: Action Grid Elements */}
      <div className="flex items-center justify-between md:justify-end gap-4 border-t border-slate-50 pt-3 md:border-none md:pt-0">
        
        {/* Modernized Search Matrix Block */}
        <div className="relative hidden lg:block w-64 xl:w-72 group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-600 transition-colors">
            <FaSearch className="w-3.5 h-3.5" />
          </div>
          <input
            type="text"
            placeholder="Search console database..."
            className="w-full text-xs sm:text-sm pl-9 pr-4 py-2 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none font-medium text-slate-700 placeholder-slate-400 transition-all duration-150"
          />
        </div>

        {/* Action Hub (Notification & Account Frame) */}
        <div className="flex items-center gap-4 ml-auto md:ml-0">
          
          {/* Notification Alert Trigger */}
          <button 
            aria-label="View system notifications"
            className="relative rounded-xl bg-slate-50 text-slate-500 border border-slate-100 p-2.5 transition-all duration-150 hover:bg-slate-100 hover:text-slate-800 focus:ring-2 focus:ring-slate-200 focus:outline-none cursor-pointer group"
          >
            <FaBell className="w-4 h-4 group-hover:rotate-12 transition-transform" />
            {/* Live Indicator Notification Dot */}
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-blue-600 ring-2 ring-white animate-pulse" />
          </button>

          {/* User Administrative Identity Matrix */}
          <div className="flex items-center gap-2.5 border-l border-slate-100 pl-4">
            <div className="relative cursor-pointer group">
              <FaUserCircle className="text-3xl sm:text-4xl text-slate-300 group-hover:text-slate-400 transition-colors" />
              <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full ring-2 ring-white" />
            </div>

            <div className="hidden sm:block select-none">
              <p className="text-xs sm:text-sm font-black text-slate-800 leading-tight">Admin Unit</p>
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mt-0.5">
                SIMS Ledger
              </p>
            </div>
          </div>

        </div>

      </div>
    </header>
  );
}