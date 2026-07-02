import { useState } from "react";
import AdminLayout from "../../components/admin/AdminLayout";
// डैशबोर्ड को प्रीमियम लुक देने के लिए आइकॉन्स
import { BellRing, PlusCircle, Trash2, Megaphone, CheckCircle, FileText } from "lucide-react";

export default function Notices() {
  // फॉर्म स्टेट
  const [form, setForm] = useState({ title: "", category: "Academic", description: "", isNew: true });
  
  // डमी नोटिस लॉग्स (SIMS Raipur डेटा आर्किटेक्चर)
  const [noticeLogs, setNoticeLogs] = useState([
    {
      id: 1,
      title: "End Semester Examination Schedule - Autumn 2026",
      category: "Exam",
      description: "The comprehensive timetable for all UG and PG theory courses has been released.",
      isNew: true
    },
    {
      id: 2,
      title: "Mega Campus Drive: Tech Mahindra & Infosys",
      category: "Placement",
      description: "Pre-placement talks and evaluation loops for final year batches start next Monday.",
      isNew: true
    }
  ]);

  const categories = ["Academic", "Exam", "Placement", "Events"];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.description) return;

    const newLog = {
      ...form,
      id: Date.now(),
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
    };

    setNoticeLogs([newLog, ...noticeLogs]);
    setForm({ title: "", category: "Academic", description: "", isNew: true });
  };

  const handleDelete = (id) => {
    setNoticeLogs(noticeLogs.filter(item => item.id !== id));
  };

  return (
    <AdminLayout>
      <div className="p-4 sm:p-6 max-w-[1600px] mx-auto font-sans">
        
        {/* 1. Dashboard Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 border-b border-slate-100 pb-5">
          <div>
            <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-2">
              <BellRing className="text-blue-600 w-6 h-6 animate-pulse" /> Announcement Control Desk
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 font-medium mt-1">
              Broadcast circulars, append system tickers, and audit public announcements.
            </p>
          </div>
          
          <div className="bg-blue-50 border border-blue-100 rounded-xl px-4 py-2 flex items-center gap-3 self-start sm:self-auto">
            <Megaphone className="w-4 h-4 text-blue-600" />
            <div className="text-xs font-bold text-blue-900">
              Live Broadcasts: <span className="text-blue-600 ml-1 font-black">{noticeLogs.length}</span>
            </div>
          </div>
        </div>

        {/* 2. Operational Matrix Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          
          {/* Circular Dispatch Form (1/3 Width) */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm lg:sticky lg:top-6">
            <div className="flex items-center gap-2 mb-4 pb-2 border-b border-slate-50">
              <PlusCircle className="w-4 h-4 text-blue-600" />
              <h2 className="text-sm font-bold text-slate-700 uppercase tracking-wider">
                Publish Circular
              </h2>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">Notice Headline</label>
                <input type="text" name="title" value={form.title} onChange={handleInputChange} placeholder="e.g., Autumn Fee Structure Update" className="w-full text-xs sm:text-sm px-3 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500 font-medium text-slate-700" required />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">Target Category Cluster</label>
                <select name="category" value={form.category} onChange={handleInputChange} className="w-full text-xs sm:text-sm px-3 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500 font-medium text-slate-600 bg-white">
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">Detailed Description Context</label>
                <textarea name="description" value={form.description} onChange={handleInputChange} rows="4" placeholder="Enter full statement context here..." className="w-full text-xs sm:text-sm px-3 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500 font-medium text-slate-700 resize-none" required />
              </div>

              {/* Checkbox wrapper for "NEW" Badge Trigger */}
              <div className="flex items-center gap-2 bg-slate-50 p-3 rounded-xl border border-slate-100">
                <input type="checkbox" id="isNew" name="isNew" checked={form.isNew} onChange={handleInputChange} className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500 cursor-pointer" />
                <label htmlFor="isNew" className="text-xs font-bold text-slate-600 cursor-pointer select-none">
                  Flag as Urgent / NEW Badge
                </label>
              </div>

              <button type="submit" className="w-full inline-flex items-center justify-center px-4 py-2.5 text-xs font-bold rounded-xl text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-600/10 transition-colors duration-150 cursor-pointer">
                Deploy to Notice Board
              </button>
            </form>
          </div>

          {/* Active Notice Queue Console (2/3 Width) */}
          <div className="lg:col-span-2 space-y-4">
            {noticeLogs.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-slate-200">
                <FileText className="w-10 h-10 text-slate-300 mx-auto" />
                <p className="mt-3 text-sm font-semibold text-slate-500">The notice register is currently hollow.</p>
              </div>
            ) : (
              noticeLogs.map((item) => (
                <div key={item.id} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 group transition-all duration-200 hover:border-blue-100/70">
                  <div className="space-y-1.5 flex-grow">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] font-bold text-blue-600 bg-blue-50 border border-blue-100 px-2 py-0.5 rounded-md">
                        {item.category}
                      </span>
                      {item.isNew && (
                        <span className="text-[10px] font-black text-amber-600 bg-amber-50 border border-amber-100 px-1.5 py-0.5 rounded animate-pulse">
                          LIVE TICKER
                        </span>
                      )}
                    </div>
                    
                    <h3 className="font-bold text-slate-800 text-base tracking-tight group-hover:text-blue-600 transition-colors duration-150">
                      {item.title}
                    </h3>
                    
                    <p className="text-xs text-slate-500 font-medium leading-relaxed max-w-2xl">
                      {item.description}
                    </p>
                  </div>

                  {/* Actions Deck */}
                  <div className="flex items-center gap-1.5 self-end sm:self-auto shrink-0">
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="p-2 rounded-xl bg-slate-50 text-slate-400 border border-slate-100 hover:text-red-600 hover:bg-red-50 hover:border-red-100 transition-all duration-150 cursor-pointer"
                      title="Purge Notice"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

        </div>
      </div>
    </AdminLayout>
  );
}