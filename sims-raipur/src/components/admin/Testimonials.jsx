import { useEffect, useState } from "react";
import AdminLayout from "../../components/admin/AdminLayout";
import TestimonialForm from "../../components/admin/testimonial/TestimonialForm";
import TestimonialTable from "../../components/admin/testimonial/TestimonialTable";
import { db } from "../../firebase/firebaseConfig";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import toast from "react-hot-toast"; // यूजर को फीडबैक देने के लिए
import { MessageSquareQuote, Loader2 } from "lucide-react";

export default function Testimonials() {
  const [list, setList] = useState([]);
  const [editItem, setEditItem] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    try {
      const snap = await getDocs(collection(db, "testimonials"));
      const data = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setList(data);
    } catch (error) {
      toast.error("डेटा लोड करने में त्रुटि हुई");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (item) => {
    if (!window.confirm("क्या आप वाकई इस टेस्टीमोनियल को डिलीट करना चाहते हैं?")) return;

    try {
      await deleteDoc(doc(db, "testimonials", item.id));
      toast.success("टेस्टीमोनियल सफलतापूर्वक डिलीट हो गया");
      fetchData();
    } catch (error) {
      toast.error("डिलीट करने में विफल");
    }
  };

  const handleEdit = (item) => {
    setEditItem(item);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AdminLayout>
      <div className="max-w-[1600px] mx-auto p-6">
        <h1 className="mb-8 text-3xl font-black text-slate-800 flex items-center gap-3">
          <MessageSquareQuote className="text-blue-700" /> Testimonials Management
        </h1>

        {/* ग्रिड लेआउट: फॉर्म और टेबल को अगल-बगल दिखाने के लिए */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 sticky top-6">
              <h2 className="text-xl font-bold mb-4">
                {editItem ? "Edit Entry" : "Add New Testimonial"}
              </h2>
              <TestimonialForm
                editItem={editItem}
                clearEdit={() => setEditItem(null)}
                onAdded={() => {
                  fetchData();
                  setEditItem(null);
                }}
              />
            </div>
          </div>

          <div className="lg:col-span-2">
            {loading ? (
              <div className="flex justify-center py-20">
                <Loader2 className="w-10 h-10 animate-spin text-blue-700" />
              </div>
            ) : (
              <TestimonialTable
                list={list}
                onDelete={handleDelete}
                onEdit={handleEdit}
              />
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}