import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { addDocument, updateDocument } from "../../../services/firestoreService";
import { Calendar, Clock, MapPin, Image as ImageIcon, AlignLeft, Tag, Save, X } from "lucide-react";

export default function EventForm({ onEventAdded, editingEvent, setEditingEvent }) {
  const [formData, setFormData] = useState({
    title: "",
    venue: "",
    date: "",
    time: "",
    imageUrl: "",
    description: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (editingEvent) {
      setFormData(editingEvent);
    } else {
      resetForm();
    }
  }, [editingEvent]);

  const resetForm = () => {
    setFormData({ title: "", venue: "", date: "", time: "", imageUrl: "", description: "" });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (editingEvent) {
        await updateDocument("events", editingEvent.id, formData);
        toast.success("Event updated successfully");
      } else {
        await addDocument("events", formData);
        toast.success("Event added successfully");
      }

      await onEventAdded?.();
      setEditingEvent(null);
      resetForm();
    } catch (error) {
      toast.error("Operation failed");
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-full rounded-xl border border-slate-200 bg-slate-50 p-3 pl-10 outline-none focus:bg-white focus:ring-2 focus:ring-blue-600 transition-all";

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
      <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-6 flex items-center gap-2">
        <Tag className="w-4 h-4" /> {editingEvent ? "Edit Event" : "Schedule New Event"}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Title */}
        <div className="relative">
          <Tag className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
          <input name="title" value={formData.title} onChange={handleChange} className={inputClass} placeholder="Event Title" required />
        </div>

        {/* Venue & Date */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <MapPin className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
            <input name="venue" value={formData.venue} onChange={handleChange} className={inputClass} placeholder="Venue" required />
          </div>
          <div className="relative">
            <Calendar className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
            <input type="date" name="date" value={formData.date} onChange={handleChange} className={inputClass} required />
          </div>
        </div>

        {/* Time & Image */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <Clock className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
            <input type="time" name="time" value={formData.time} onChange={handleChange} className={inputClass} required />
          </div>
          <div className="relative">
            <ImageIcon className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
            <input type="url" name="imageUrl" value={formData.imageUrl} onChange={handleChange} className={inputClass} placeholder="Banner Image URL" />
          </div>
        </div>

        {/* Description */}
        <div className="relative">
          <AlignLeft className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
          <textarea name="description" rows="4" value={formData.description} onChange={handleChange} className={`${inputClass} pl-10`} placeholder="Event Details..." />
        </div>

        {/* Buttons */}
        <div className="flex gap-3 pt-2">
          <button type="submit" disabled={loading} className="flex-1 flex items-center justify-center gap-2 bg-blue-900 text-white rounded-xl py-3 font-bold hover:bg-blue-950 transition-all">
            <Save className="w-4 h-4" /> {loading ? "Processing..." : editingEvent ? "Update Event" : "Save Event"}
          </button>
          
          {editingEvent && (
            <button type="button" onClick={() => setEditingEvent(null)} className="px-6 bg-slate-100 text-slate-600 rounded-xl font-bold hover:bg-slate-200 transition-all">
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </form>
    </div>
  );
}