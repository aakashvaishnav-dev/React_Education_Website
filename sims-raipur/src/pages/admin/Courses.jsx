import { useEffect, useState } from "react";

import AdminLayout from "../../components/admin/AdminLayout";
import CourseForm from "../../components/admin/courses/CourseForm";
import CourseTable from "../../components/admin/courses/CourseTable";

import { getCourses } from "../../services/courseService";
// डैशबोर्ड को प्रीमियम लुक देने के लिए आइकॉन्स
import { BookOpen, PlusCircle, FileText } from "lucide-react";

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [editingCourse, setEditingCourse] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const loadCourses = async () => {
    setIsLoading(true);
    try {
      const data = await getCourses();
      setCourses(data || []);
    } catch (error) {
      console.error("Failed to load courses:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadCourses();
  }, []);

  return (
    <AdminLayout>
      <div className="p-4 sm:p-6 max-w-[1600px] mx-auto font-sans">
        
        {/* 1. Dashboard Action Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 border-b border-slate-100 pb-5">
          <div>
            <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-2">
              <BookOpen className="text-blue-600 w-6 h-6" /> Course Catalog Matrix
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 font-medium mt-1">
              Create, modify, and audit academic bundles mapped under SIMS Raipur ledger.
            </p>
          </div>
          
          {/* त्वरित स्टेटस काउंटर */}
          <div className="bg-blue-50 border border-blue-100 rounded-xl px-4 py-2 flex items-center gap-3 self-start sm:self-auto">
            <FileText className="w-4 h-4 text-blue-600" />
            <div className="text-xs font-bold text-blue-900">
              Total Active Programs: <span className="text-blue-600 ml-1 font-black">{courses.length}</span>
            </div>
          </div>
        </div>

        {/* 2. Responsive Split Grid: Form (Left/Top) & Table (Right/Bottom) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          
          {/* कोर्स मैनेजमेंट फॉर्म - मोबाइल पर ऊपर, बड़ी स्क्रीन पर बाईं तरफ चिपका रहेगा */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm lg:sticky lg:top-6">
            <div className="flex items-center gap-2 mb-4 pb-2 border-b border-slate-50">
              <PlusCircle className="w-4 h-4 text-blue-600" />
              <h2 className="text-sm font-bold text-slate-700 uppercase tracking-wider">
                {editingCourse ? "Modify Existing Course" : "Register New Course"}
              </h2>
            </div>
            
            <CourseForm
              editingCourse={editingCourse}
              setEditingCourse={setEditingCourse}
              onCourseAdded={loadCourses}
            />
          </div>

          {/* डेटा टेबल ब्लॉक - बड़ी स्क्रीन पर 2 कॉलम की जगह घेरेगा */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-20 gap-3">
                <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-xs font-semibold text-slate-400">Syncing course registry...</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <CourseTable
                  courses={courses}
                  onCourseDeleted={loadCourses}
                  onEdit={setEditingCourse}
                />
              </div>
            )}
          </div>

        </div>
      </div>
    </AdminLayout>
  );
}