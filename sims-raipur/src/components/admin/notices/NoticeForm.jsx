import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { addDocument, updateDocument } from "../../../services/firestoreService";
import { Save, X, FileText, Calendar, Link as LinkIcon, AlignLeft } from "lucide-react";

export default function NoticeForm({ onNoticeAdded, editingNotice, setEditingNotice }) {
  const [formData, setFormData] = useState({
    title: "",
    date: "",
    pdfUrl: "",
    description: "",
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (editingNotice) {
      setFormData(editingNotice);
    } else {
      resetForm();
    }
  }, [editingNotice]);

  const resetForm = () => {
    setFormData({ title: "", date: "", pdfUrl: "", description: "" });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (editingNotice) {
        await updateDocument("notices", editingNotice.id, formData);
        toast.success("Notice updated successfully");
      } else {
        await addDocument("notices", formData);
        toast.success("Notice added successfully");
      }

      if (onNoticeAdded) await onNoticeAdded();
      setEditingNotice(null);
      resetForm();
    } catch (error) {
      toast.error("Operation failed");
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-full rounded-xl border border-slate-200 bg-slate-50 p-3 focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Title */}
      <div>
        <label className="text-xs font-bold text-slate-500 uppercase ml-1 mb-1 block">Notice Title</label>
        <div className="relative">
          <FileText className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
          <input type="text" name="title" value={formData.title} onChange={handleChange} className={`${inputClass} pl-10`} required placeholder="Enter clear heading..." />
        </div>
      </div>

      {/* Date */}
      <div>
        <label className="text-xs font-bold text-slate-500 uppercase ml-1 mb-1 block">Publish Date</label>
        <div className="relative">
          <Calendar className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
          <input type="date" name="date" value={formData.date} onChange={handleChange} className={`${inputClass} pl-10`} required />
        </div>
      </div>

      {/* PDF URL */}
      <div>
        <label className="text-xs font-bold text-slate-500 uppercase ml-1 mb-1 block">PDF Resource Link</label>
        <div className="relative">
          <LinkIcon className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
          <input type="url" name="pdfUrl" value={formData.pdfUrl} onChange={handleChange} className={`${inputClass} pl-10`} placeholder="https://..." />
        </div>
      </div>

      {/* Description */}
      <div>
        <label className="text-xs font-bold text-slate-500 uppercase ml-1 mb-1 block">Description</label>
        <textarea name="description" rows="4" value={formData.description} onChange={handleChange} className={inputClass} placeholder="Add context or details..." />
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-2">
        <button type="submit" disabled={loading} className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-blue-900 text-white font-bold py-3 hover:bg-blue-950 transition-all">
          <Save className="w-4 h-4" />
          {loading ? "Processing..." : editingNotice ? "Update Notice" : "Save Notice"}
        </button>

        {editingNotice && (
          <button type="button" onClick={() => setEditingNotice(null)} className="px-6 rounded-xl bg-slate-100 text-slate-600 font-bold hover:bg-slate-200 transition-all">
            <X className="w-5 h-5" />
          </button>
        )}
      </div>
    </form>
  );
}