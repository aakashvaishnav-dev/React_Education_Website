import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { addCourse, updateCourse } from "../../../services/courseService";
import { BookOpen, Clock, GraduationCap, AlignLeft, Save, X, Tag } from "lucide-react";

export default function CourseForm({ onCourseAdded, editingCourse, setEditingCourse }) {
  const [formData, setFormData] = useState({
    title: "",
    duration: "",
    eligibility: "",
    description: "",
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (editingCourse) {
      setFormData(editingCourse);
    } else {
      resetForm();
    }
  }, [editingCourse]);

  const resetForm = () => {
    setFormData({ title: "", duration: "", eligibility: "", description: "" });
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (editingCourse) {
        await updateCourse(editingCourse.id, formData);
        toast.success("Course updated successfully");
      } else {
        await addCourse(formData);
        toast.success("Course added successfully");
      }

      await onCourseAdded?.();
      setEditingCourse(null);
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
        <Tag className="w-4 h-4" /> {editingCourse ? "Edit Course" : "Add New Course"}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Title */}
        <div className="relative">
          <BookOpen className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
          <input name="title" value={formData.title} onChange={handleChange} className={inputClass} placeholder="Course Name" required />
        </div>

        {/* Duration & Eligibility */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <Clock className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
            <input name="duration" value={formData.duration} onChange={handleChange} className={inputClass} placeholder="Duration (e.g., 3 Years)" required />
          </div>
          <div className="relative">
            <GraduationCap className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
            <input name="eligibility" value={formData.eligibility} onChange={handleChange} className={inputClass} placeholder="Eligibility" required />
          </div>
        </div>

        {/* Description */}
        <div className="relative">
          <AlignLeft className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
          <textarea name="description" rows="5" value={formData.description} onChange={handleChange} className={`${inputClass} pl-10`} placeholder="Course Description..." />
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-2">
          <button type="submit" disabled={loading} className="flex-1 flex items-center justify-center gap-2 bg-blue-900 text-white rounded-xl py-3 font-bold hover:bg-blue-950 transition-all">
            <Save className="w-4 h-4" /> {loading ? "Processing..." : editingCourse ? "Update Course" : "Save Course"}
          </button>
          
          {editingCourse && (
            <button type="button" onClick={() => setEditingCourse(null)} className="px-6 bg-slate-100 text-slate-600 rounded-xl font-bold hover:bg-slate-200 transition-all">
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </form>
    </div>
  );
}