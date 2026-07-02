import { useState, useMemo } from "react";
import { Bell, Calendar, ArrowUpRight, FileText } from "lucide-react";

export default function Notice() {
  // एक्टिव फ़िल्टर स्टेट (Default: All Notices)
  const [activeFilter, setActiveFilter] = useState("All");

  const categories = ["All", "Academic", "Exam", "Placement", "Events"];

  // डमी नोटिस डेटा (SIMS Raipur के संदर्भ में)
  const notices = [
    {
      id: 1,
      category: "Exam",
      title: "End Semester Examination Schedule - Autumn 2026",
      date: "June 28, 2026",
      description: "The comprehensive timetable for all UG and PG theory & practical courses has been released. Absolute compliance with regular timings is mandatory.",
      isNew: true,
      tagColor: "bg-red-50 text-red-700 border-red-100"
    },
    {
      id: 2,
      category: "Placement",
      title: "Mega Campus Drive: Tech Mahindra & Infosys Recruitment",
      date: "June 25, 2026",
      description: "Pre-placement talks and initial coding evaluation loops for final year B.Tech & MCA matrices will begin from next Monday. Register before Friday.",
      isNew: true,
      tagColor: "bg-emerald-50 text-emerald-700 border-emerald-100"
    },
    {
      id: 3,
      category: "Academic",
      title: "Re-registration Window for Next Academic Session",
      date: "June 20, 2026",
      description: "All intermediate batch students must submit their choice-based credit catalogs and clear pending dues through the ERP dashboard.",
      isNew: false,
      tagColor: "bg-blue-50 text-blue-700 border-blue-100"
    },
    {
      id: 4,
      category: "Events",
      title: "National Level Hackathon - HackSIMS 2026",
      date: "June 15, 2026",
      description: "Problem statements across cybersecurity, cloud structures, and AI-driven automation have been unlocked. Grand prize pool of ₹1,50,000.",
      isNew: false,
      tagColor: "bg-purple-50 text-purple-700 border-purple-100"
    }
  ];

  // फ़िल्टर के हिसाब से नोटिस शॉर्टलिस्ट करना
  const filteredNotices = useMemo(() => {
    return activeFilter === "All"
      ? notices
      : notices.filter(notice => notice.category === activeFilter);
  }, [activeFilter]);

  return (
    <div className="bg-slate-50 py-16 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-5xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              <Bell className="w-3 h-3 animate-swing" /> Announcements
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-blue-950 mt-3">
              Official Notice Board
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-500 font-medium">
              Stay updated with the latest institutional logs, academic schedules, and operational circulars.
            </p>
          </div>

          {/* Categories Tab / Scrollbar on Mobile */}
          <div className="flex overflow-x-auto gap-2 pb-2 md:pb-0 scrollbar-none border-b border-slate-100 md:border-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-1.5 rounded-xl text-xs font-bold border transition-all duration-200 cursor-pointer whitespace-nowrap ${
                  activeFilter === cat
                    ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                    : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Notices Stack */}
        <div className="space-y-4">
          {filteredNotices.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-100 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col sm:flex-row sm:items-start gap-4 group relative overflow-hidden"
            >
              {/* Left Side: Date Accent Block */}
              <div className="flex items-center sm:flex-col gap-2 sm:gap-1 text-slate-400 sm:min-w-[100px]">
                <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-slate-400" />
                <span className="text-xs font-semibold tracking-tight">{item.date}</span>
              </div>

              {/* Center: Context */}
              <div className="flex-grow space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md border ${item.tagColor}`}>
                    {item.category}
                  </span>
                  {item.isNew && (
                    <span className="text-[10px] font-extrabold text-amber-600 bg-amber-50 border border-amber-100 px-1.5 py-0.5 rounded animate-pulse">
                      NEW
                    </span>
                  )}
                </div>
                
                <h3 className="font-bold text-slate-800 text-base sm:text-lg tracking-tight group-hover:text-blue-600 transition-colors duration-150 flex items-center gap-1.5">
                  {item.title}
                </h3>
                
                <p className="text-xs sm:text-sm text-slate-500 font-medium leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Right Side: Action Link Asset */}
              <div className="pt-2 sm:pt-0 self-end sm:self-start flex justify-end">
                <button className="p-2 rounded-xl bg-slate-50 border border-slate-100 text-slate-400 group-hover:text-blue-600 group-hover:bg-blue-50 group-hover:border-blue-100 transition-all duration-200 cursor-pointer">
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}

          {/* Fallback Empty State */}
          {filteredNotices.length === 0 && (
            <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-slate-200">
              <FileText className="w-10 h-10 text-slate-300 mx-auto" />
              <p className="mt-3 text-sm font-semibold text-slate-500">No notices posted under this cluster.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}