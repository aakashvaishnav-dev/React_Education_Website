import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { addFaculty, updateFaculty } from "../../../services/facultyService";
import { User, BookOpen, Award, Image as ImageIcon, Save, X, CheckCircle } from "lucide-react";

export default function FacultyForm({ onAdded, editItem, clearEdit }) {
  const [form, setForm] = useState({
    name: "",
    department: "",
    designation: "",
    featured: false,
  });
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (editItem) {
      setForm({
        name: editItem.name || "",
        department: editItem.department || "",
        designation: editItem.designation || "",
        featured: editItem.featured || false,
      });
      setPreview(editItem.imageUrl);
    } else {
      setForm({ name: "", department: "", designation: "", featured: false });
      setPreview(null);
      setFile(null);
    }
  }, [editItem]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.department) return toast.error("Name & Dept required");

    setLoading(true);
    try {
      if (editItem) {
        await updateFaculty(editItem.id, form);
        toast.success("Profile Updated!");
      } else {
        if (!file) return toast.error("Profile Image required");
        await addFaculty(file, form, setProgress);
        toast.success("Faculty Registered!");
      }
      onAdded?.();
      clearEdit?.();
    } catch (err) {
      toast.error("Operation failed");
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-full rounded-xl border border-slate-200 bg-slate-50 p-3 outline-none focus:ring-2 focus:ring-blue-600 transition-all";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Name */}
      <div className="relative">
        <User className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
        <input name="name" value={form.name} onChange={handleChange} className={`${inputClass} pl-10`} placeholder="Full Name" required />
      </div>

      {/* Dept & Designation */}
      <div className="grid grid-cols-2 gap-3">
        <div className="relative">
          <BookOpen className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
          <input name="department" value={form.department} onChange={handleChange} className={`${inputClass} pl-10`} placeholder="Dept" required />
        </div>
        <div className="relative">
          <Award className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
          <input name="designation" value={form.designation} onChange={handleChange} className={`${inputClass} pl-10`} placeholder="Designation" />
        </div>
      </div>

      {/* Image Upload */}
      {!editItem && (
        <div className="border border-dashed border-slate-300 rounded-xl p-4 text-center">
          <input type="file" onChange={(e) => { setFile(e.target.files[0]); setPreview(URL.createObjectURL(e.target.files[0])); }} className="hidden" id="f-upload" />
          <label htmlFor="f-upload" className="cursor-pointer flex flex-col items-center text-xs font-bold text-slate-500">
            <ImageIcon className="w-6 h-6 mb-2 text-blue-600" /> Click to Upload Photo
          </label>
        </div>
      )}

      {preview && (
        <div className="relative w-24 h-24 mx-auto rounded-full overflow-hidden border-2 border-white shadow-lg">
          <img src={preview} className="w-full h-full object-cover" alt="preview" />
        </div>
      )}

      {/* Featured Checkbox */}
      <label className="flex items-center gap-2 text-sm font-bold text-slate-600 cursor-pointer p-2 rounded-lg bg-slate-50">
        <input type="checkbox" name="featured" checked={form.featured} onChange={handleChange} className="w-4 h-4 accent-blue-600" />
        <CheckCircle className="w-4 h-4 text-amber-500" /> Mark as Featured Faculty
      </label>

      {/* Progress & Submit */}
      {loading && <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden"><div className="h-2 bg-blue-600 transition-all" style={{ width: `${progress}%` }} /></div>}
      
      <div className="flex gap-3">
        <button disabled={loading} className="flex-1 rounded-xl bg-blue-900 py-3 text-white font-bold hover:bg-blue-950 transition-all">
          {loading ? "Processing..." : editItem ? "Update Profile" : "Register Faculty"}
        </button>
        {editItem && <button type="button" onClick={clearEdit} className="px-6 rounded-xl bg-slate-100 text-slate-600 font-bold"><X /></button>}
      </div>
    </form>
  );
}