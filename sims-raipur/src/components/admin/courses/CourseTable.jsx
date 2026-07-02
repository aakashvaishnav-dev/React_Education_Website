import { deleteCourse } from "../../../services/courseService";
import toast from "react-hot-toast";
import { BookOpen, Pencil, Trash2 } from "lucide-react";

export default function CourseTable({ courses, onCourseDeleted, onEdit }) {
  const handleDelete = async (id) => {
    if (!window.confirm("Permanently remove this course?")) return;

    try {
      await deleteCourse(id);
      toast.success("Course deleted successfully");
      onCourseDeleted?.();
    } catch (error) {
      toast.error("Delete failed");
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
      {/* Table Header */}
      <div className="px-6 py-5 border-b border-slate-50 flex items-center justify-between">
        <h2 className="text-sm font-bold text-slate-700 uppercase tracking-wider flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-blue-600" />
          Course Catalog ({courses.length})
        </h2>
      </div>

      {/* Table Container */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-slate-400 text-xs uppercase tracking-wider">
              <th className="px-4 py-3 font-bold">Course Name</th>
              <th className="px-4 py-3 font-bold">Duration</th>
              <th className="px-4 py-3 font-bold">Eligibility</th>
              <th className="px-4 py-3 font-bold text-right">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-50">
            {courses.length > 0 ? (
              courses.map((course) => (
                <tr key={course.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-4 font-bold text-slate-800">{course.title}</td>
                  <td className="px-4 py-4 text-slate-600 text-sm font-medium">{course.duration}</td>
                  <td className="px-4 py-4 text-slate-600 text-sm">{course.eligibility}</td>
                  <td className="px-4 py-4 text-right space-x-2">
                    <button
                      onClick={() => onEdit(course)}
                      className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition-all"
                    >
                      <Pencil className="w-3 h-3 inline mr-1" /> Edit
                    </button>
                    <button
                      onClick={() => handleDelete(course.id)}
                      className="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-bold text-red-600 hover:bg-red-100 transition-all"
                    >
                      <Trash2 className="w-3 h-3 inline mr-1" /> Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="px-6 py-10 text-center text-slate-400 font-medium">
                  No courses available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}