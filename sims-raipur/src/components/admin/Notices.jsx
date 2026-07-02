import { useEffect, useState } from "react";
import AdminLayout from "../../components/admin/AdminLayout";
import NoticeForm from "../../components/admin/notices/NoticeForm";
import NoticeTable from "../../components/admin/notices/NoticeTable";
import toast from "react-hot-toast";
import { getDocuments, deleteDocument } from "../../services/firestoreService";
import { Bell, PlusCircle, RefreshCw, ClipboardList } from "lucide-react";

export default function Notices() {
  const [notices, setNotices] = useState([]);
  const [editingNotice, setEditingNotice] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const loadNotices = async () => {
    setIsLoading(true);
    try {
      const data = await getDocuments("notices");
      setNotices(data || []);
    } catch (error) {
      console.error("Notice sync error:", error);
      toast.error("Failed to sync notice board");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Permanently archive this circular?")) return;

    try {
      await deleteDocument("notices", id);
      toast.success("Notice removed");
      loadNotices();
    } catch (error) {
      toast.error("Deletion failed");
    }
  };

  useEffect(() => {
    loadNotices();
  }, []);

  return (
    <AdminLayout title="Notice Management">
      <div className="p-4 sm:p-6 max-w-[1600px] mx-auto font-sans">
        
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 border-b border-slate-100 pb-5">
          <div>
            <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-2">
              <Bell className="text-blue-600 w-6 h-6" /> Notice Board Ledger
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 font-medium mt-1">
              Broadcast circulars, official updates, and alerts to the student/faculty body.
            </p>
          </div>
          
          <button 
            onClick={loadNotices}
            className="flex items-center gap-2 px-4 py-2 text-xs font-bold text-slate-600 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`} />
            Refresh Feed
          </button>
        </div>

        {/* Responsive Grid Split */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          
          {/* Form Side */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm lg:sticky lg:top-6">
            <div className="flex items-center gap-2 mb-4 pb-2 border-b border-slate-50">
              <PlusCircle className="w-4 h-4 text-blue-600" />
              <h2 className="text-sm font-bold text-slate-700 uppercase tracking-wider">
                {editingNotice ? "Edit Circular" : "Draft New Circular"}
              </h2>
            </div>
            <NoticeForm
              onNoticeAdded={() => {
                loadNotices();
                setEditingNotice(null);
                toast.success(editingNotice ? "Circular updated" : "Circular broadcasted");
              }}
              editingNotice={editingNotice}
              setEditingNotice={setEditingNotice}
            />
          </div>

          {/* Table Side */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden min-h-[500px]">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center h-full py-20 text-slate-400">
                <RefreshCw className="w-8 h-8 animate-spin mb-3" />
                <p className="text-xs font-bold">Synchronizing board...</p>
              </div>
            ) : notices.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full py-20 text-slate-400">
                <ClipboardList className="w-12 h-12 mb-3 opacity-20" />
                <p className="text-sm font-bold">The notice board is currently empty.</p>
              </div>
            ) : (
              <NoticeTable
                notices={notices}
                onDelete={handleDelete}
                onEdit={setEditingNotice}
              />
            )}
          </div>

        </div>
      </div>
    </AdminLayout>
  );
}