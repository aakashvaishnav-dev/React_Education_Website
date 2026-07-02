import { useEffect, useState } from "react";
import AdminLayout from "../../components/admin/AdminLayout";

import TestimonialForm from "../../components/admin/testimonial/TestimonialForm";
import TestimonialTable from "../../components/admin/testimonial/TestimonialTable";

import { db } from "../../firebase/firebaseConfig";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";

// डैशबोर्ड को एक प्रो-सॉफ्टवेयर लुक देने के लिए आइकॉन्स
import { MessageSquareQuote, PlusCircle, Layers } from "lucide-react";
import toast from "react-hot-toast";

export default function Testimonials() {
  const [list, setList] = useState([]);
  const [editItem, setEditItem] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // 📌 Fetch data from Firestore
  const fetchData = async () => {
    setIsLoading(true);
    try {
      const snap = await getDocs(collection(db, "testimonials"));
      const data = snap.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      }));
      setList(data || []);
    } catch (error) {
      console.error("Firestore sync breakdown:", error);
      toast.error("Failed to fetch testimonials registry");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // 📌 Delete Document
  const handleDelete = async (item) => {
    if (!window.confirm("Are you sure you want to delete this alumnus feedback item?")) return;

    try {
      await deleteDoc(doc(db, "testimonials", item.id));
      toast.success("Testimonial removed safely");
      fetchData();
    } catch (error) {
      console.error("Deletion failed:", error);
      toast.error("Failed to purge target database record");
    }
  };

  // 📌 Trigger Edit Mode
  const handleEdit = (item) => {
    setEditItem(item);
    // छोटी स्क्रीन पर फॉर्म तक आसानी से पहुँचने के लिए स्मूथ स्क्रॉल
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AdminLayout>
      <div className="p-4 sm:p-6 max-w-[1600px] mx-auto font-sans">
        
        {/* 1. System Header Element */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 border-b border-slate-100 pb-5">
          <div>
            <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-2">
              <MessageSquareQuote className="text-blue-600 w-6 h-6" /> Testimonials Ledger
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 font-medium mt-1">
              Audit, moderate, and deploy alumni feedback blocks displayed on the public landing stream.
            </p>
          </div>
          
          <div className="bg-blue-50 border border-blue-100 rounded-xl px-4 py-2 flex items-center gap-3 self-start sm:self-auto">
            <Layers className="w-4 h-4 text-blue-600" />
            <div className="text-xs font-bold text-blue-900">
              Active Reviews: <span className="text-blue-600 ml-1 font-black">{list.length}</span>
            </div>
          </div>
        </div>

        {/* 2. Responsive Side-by-Side Split Architecture */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          
          {/* Left Block: Interactive Form Console (1/3 Width) */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm lg:sticky lg:top-6">
            <div className="flex items-center gap-2 mb-4 pb-2 border-b border-slate-50">
              <PlusCircle className="w-4 h-4 text-blue-600" />
              <h2 className="text-sm font-bold text-slate-700 uppercase tracking-wider">
                {editItem ? "Modify Review Entry" : "Ingest New Review"}
              </h2>
            </div>
            
            <TestimonialForm
              onAdded={() => {
                fetchData();
                setEditItem(null);
                toast.success(editItem ? "Review entry updated" : "New review pinned to board");
              }}
              editItem={editItem}
              clearEdit={() => setEditItem(null)}
            />
          </div>

          {/* Right Block: Content Data Table Container (2/3 Width) */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            {isLoading ? (
              /* सुंदर सिन्क्रोनाइज़ेशन स्पिनर */
              <div className="flex flex-col items-center justify-center py-20 gap-3">
                <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-xs font-semibold text-slate-400">Syncing live reviews registry...</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <TestimonialTable
                  list={list}
                  onDelete={handleDelete}
                  onEdit={handleEdit}
                />
              </div>
            )}
          </div>

        </div>
      </div>
    </AdminLayout>
  );
}