import { useState, useMemo } from "react";
import AdminLayout from "../../components/admin/AdminLayout";
// डैशबोर्ड को प्रीमियम लुक देने के लिए आइकॉन्स
import { CalendarDays, PlusCircle, Sparkles, Clock, Trash2, Edit3, Image } from "lucide-react";

export default function Events() {
  // फॉर्म स्टेट्स
  const [eventForm, setEventForm] = useState({ title: "", date: "", location: "", description: "" });
  const [isEditing, setIsEditing] = useState(false);

  // डमी इवेंट्स डेटा (SIMS Raipur मैट्रिक्स के अनुसार)
  const [events, setEvents] = useState([
    {
      id: 1,
      title: "Annual Tech Fest - TechX 2026",
      date: "2026-11-15",
      location: "Main Campus Auditorium",
      description: "National level coding matrix, robotics battle, and brain-storming hackathons."
    },
    {
      id: 2,
      title: "Corporate Orientation Desk",
      date: "2026-08-22",
      location: "Seminar Hall 2",
      description: "Industry stalwarts guiding final year students into enterprise leadership loops."
    }
  ]);

  const handleInputChange = (e) => {
    setEventForm({ ...eventForm, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!eventForm.title || !eventForm.date) return;

    if (isEditing) {
      setEvents(events.map(ev => ev.id === eventForm.id ? eventForm : ev));
      setIsEditing(false);
    } else {
      setEvents([...events, { ...eventForm, id: Date.now() }]);
    }
    setEventForm({ title: "", date: "", location: "", description: "" });
  };

  const handleEdit = (item) => {
    setEventForm(item);
    setIsEditing(true);
  };

  const handleDelete = (id) => {
    setEvents(events.filter(ev => ev.id !== id));
  };

  return (
    <AdminLayout>
      <div className="p-4 sm:p-6 max-w-[1600px] mx-auto font-sans">
        
        {/* 1. Dashboard Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 border-b border-slate-100 pb-5">
          <div>
            <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-2">
              <CalendarDays className="text-blue-600 w-6 h-6" /> Event Management Deck
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 font-medium mt-1">
              Schedule, track, and publish extracurricular events for SIMS Raipur ledger.
            </p>
          </div>
          
          <div className="bg-blue-50 border border-blue-100 rounded-xl px-4 py-2 flex items-center gap-3 self-start sm:self-auto">
            <Sparkles className="w-4 h-4 text-blue-600 animate-pulse" />
            <div className="text-xs font-bold text-blue-900">
              Active Logs: <span className="text-blue-600 ml-1 font-black">{events.length}</span>
            </div>
          </div>
        </div>

        {/* 2. Split Matrix Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          
          {/* Action Form Element (1/3 Width) */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm lg:sticky lg:top-6">
            <div className="flex items-center gap-2 mb-4 pb-2 border-b border-slate-50">
              <PlusCircle className="w-4 h-4 text-blue-600" />
              <h2 className="text-sm font-bold text-slate-700 uppercase tracking-wider">
                {isEditing ? "Modify Event Details" : "Register New Event"}
              </h2>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">Event Title</label>
                <input type="text" name="title" value={eventForm.title} onChange={handleInputChange} placeholder="e.g., HackSIMS 2026" className="w-full text-xs sm:text-sm px-3 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500 font-medium text-slate-700" required />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">Date</label>
                  <input type="date" name="date" value={eventForm.date} onChange={handleInputChange} className="w-full text-xs sm:text-sm px-3 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500 font-medium text-slate-600" required />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">Venue/Location</label>
                  <input type="text" name="location" value={eventForm.location} onChange={handleInputChange} placeholder="Hall A" className="w-full text-xs sm:text-sm px-3 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500 font-medium text-slate-700" />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">Brief Context</label>
                <textarea name="description" value={eventForm.description} onChange={handleInputChange} rows="3" placeholder="Describe the scope of this event..." className="w-full text-xs sm:text-sm px-3 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500 font-medium text-slate-700 resize-none" />
              </div>

              <div className="flex gap-2 pt-2">
                <button type="submit" className="flex-grow inline-flex items-center justify-center px-4 py-2.5 text-xs font-bold rounded-xl text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-600/10 transition-colors duration-150 cursor-pointer">
                  {isEditing ? "Update Matrix" : "Deploy Event"}
                </button>
                {isEditing && (
                  <button type="button" onClick={() => { setIsEditing(false); setEventForm({ title: "", date: "", location: "", description: "" }); }} className="px-4 py-2.5 text-xs font-bold rounded-xl text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors duration-150 cursor-pointer">
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* Real-time Event Queue List (2/3 Width) */}
          <div className="lg:col-span-2 space-y-4">
            {events.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-slate-200">
                <Clock className="w-10 h-10 text-slate-300 mx-auto" />
                <p className="mt-3 text-sm font-semibold text-slate-500">No scheduled events logged inside the matrix.</p>
              </div>
            ) : (
              events.map((item) => (
                <div key={item.id} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 group transition-all duration-200 hover:border-blue-100/70">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] font-bold text-blue-600 bg-blue-50 border border-blue-100 px-2 py-0.5 rounded-md flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {item.date}
                      </span>
                      {item.location && (
                        <span className="text-[10px] font-medium text-slate-400 bg-slate-50 px-2 py-0.5 rounded-md">
                          📍 {item.location}
                        </span>
                      )}
                    </div>
                    <h3 className="font-bold text-slate-800 text-base tracking-tight group-hover:text-blue-600 transition-colors duration-150">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium leading-relaxed max-w-xl">
                      {item.description}
                    </p>
                  </div>

                  {/* Actions Console */}
                  <div className="flex items-center gap-1.5 self-end sm:self-auto border-t sm:border-none pt-3 sm:pt-0 w-full sm:w-auto justify-end">
                    <button onClick={() => handleEdit(item)} className="p-2 rounded-xl bg-slate-50 text-slate-500 border border-slate-100 hover:text-blue-600 hover:bg-blue-50 hover:border-blue-100 transition-all duration-200 cursor-pointer">
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button onClick={() => handleDelete(item)} className="p-2 rounded-xl bg-slate-50 text-slate-400 border border-slate-100 hover:text-red-600 hover:bg-red-50 hover:border-red-100 transition-all duration-200 cursor-pointer">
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