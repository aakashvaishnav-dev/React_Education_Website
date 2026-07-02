import { useEffect, useState } from "react";
import AdminLayout from "../../components/admin/AdminLayout";
import FacultyForm from "../../components/admin/faculty/FacultyForm";
import FacultyGrid from "../../components/admin/faculty/FacultyGrid";
import { getDocs, collection } from "firebase/firestore";
import { db } from "../../firebase/firebaseConfig";
import { deleteFaculty } from "../../services/facultyService";
import toast from "react-hot-toast";

// आइकॉन्स
import { Users, PlusCircle, RefreshCw, UserPlus } from "lucide-react";

export default function Faculty() {
  const [list, setList] = useState([]);
  const [editItem, setEditItem] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const snap = await getDocs(collection(db, "faculty"));
      const data = snap.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      }));
      setList(data);
    } catch (error) {
      toast.error("Failed to load faculty registry");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (item) => {
    if (!window.confirm("Remove this faculty member from the directory?")) return;

    try {
      await deleteFaculty(item);
      toast.success("Faculty profile archived");
      fetchData();
    } catch (error) {
      toast.error("Deletion failed");
    }
  };

  const handleEdit = (item) => {
    setEditItem(item);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AdminLayout title="Faculty Management">
      <div className="p-4 sm:p-6 max-w-[1600px] mx-auto font-sans">
        
        {/* Header Engine */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 border-b border-slate-100 pb-5">
          <div>
            <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-2">
              <Users className="text-blue-600 w-6 h-6" /> Faculty Directory
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 font-medium mt-1">
              Manage departmental headcounts, profiles, and academic designations.
            </p>
          </div>
          
          <button 
            onClick={fetchData}
            className="flex items-center gap-2 px-4 py-2 text-xs font-bold text-slate-600 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`} />
            Refresh Directory
          </button>
        </div>

        {/* Responsive Grid Split */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          
          {/* Form Side */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm lg:sticky lg:top-6">
            <div className="flex items-center gap-2 mb-4 pb-2 border-b border-slate-50">
              <UserPlus className="w-4 h-4 text-blue-600" />
              <h2 className="text-sm font-bold text-slate-700 uppercase tracking-wider">
                {editItem ? "Update Profile" : "Register Faculty"}
              </h2>
            </div>
            <FacultyForm
              editItem={editItem}
              clearEdit={() => setEditItem(null)}
              onAdded={() => {
                fetchData();
                setEditItem(null);
                toast.success(editItem ? "Profile updated" : "Faculty member registered");
              }}
            />
          </div>

          {/* Directory Side */}
          <div className="lg:col-span-2">
            {isLoading ? (
              <div className="text-center py-20 text-slate-400 font-bold text-sm">
                <RefreshCw className="w-8 h-8 animate-spin mx-auto mb-3" />
                Syncing directory...
              </div>
            ) : list.length === 0 ? (
              <div className="bg-white p-10 rounded-2xl border border-dashed border-slate-200 text-center text-slate-400">
                <Users className="w-12 h-12 mx-auto mb-3 opacity-20" />
                <p>No faculty members registered.</p>
              </div>
            ) : (
              <FacultyGrid
                list={list}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}