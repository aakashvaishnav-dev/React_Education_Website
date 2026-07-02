import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Image, PlusCircle, LayoutGrid, RefreshCw } from "lucide-react";

import AdminLayout from "../../components/admin/AdminLayout";
import GalleryForm from "../../components/admin/gallery/GalleryForm";
import GalleryTable from "../../components/admin/gallery/GalleryTable";
import { getDocuments, deleteGalleryItem } from "../../services/firestoreService";

export default function Gallery() {
  const [images, setImages] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadImages = async () => {
    setIsLoading(true);
    try {
      const data = await getDocuments("gallery");
      setImages(data || []);
    } catch (error) {
      console.error("Gallery sync error:", error);
      toast.error("Failed to sync gallery assets");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadImages();
  }, []);

  const handleDelete = async (item) => {
    if (!window.confirm("Permanently purge this image from the gallery?")) return;

    try {
      await deleteGalleryItem(item);
      toast.success("Asset removed successfully");
      loadImages();
    } catch (error) {
      console.error(error);
      toast.error("Deletion failed");
    }
  };

  return (
    <AdminLayout title="Gallery Management">
      <div className="p-4 sm:p-6 max-w-[1600px] mx-auto font-sans">
        
        {/* Header Engine */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 border-b border-slate-100 pb-5">
          <div>
            <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-2">
              <Image className="text-blue-600 w-6 h-6" /> Campus Media Gallery
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 font-medium mt-1">
              Upload, organize, and manage campus visual assets and event highlights.
            </p>
          </div>
          
          <button 
            onClick={loadImages}
            className="flex items-center gap-2 px-4 py-2 text-xs font-bold text-slate-600 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`} />
            Refresh Assets
          </button>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          
          {/* Left Block: Upload Form */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm lg:sticky lg:top-6">
            <div className="flex items-center gap-2 mb-4 pb-2 border-b border-slate-50">
              <PlusCircle className="w-4 h-4 text-blue-600" />
              <h2 className="text-sm font-bold text-slate-700 uppercase tracking-wider">
                Ingest New Media
              </h2>
            </div>
            <GalleryForm onImageAdded={loadImages} />
          </div>

          {/* Right Block: Asset Grid */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden min-h-[500px]">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center h-full py-20 text-slate-400">
                <RefreshCw className="w-8 h-8 animate-spin mb-3" />
                <p className="text-xs font-bold">Fetching visual assets...</p>
              </div>
            ) : images.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full py-20 text-slate-400">
                <LayoutGrid className="w-12 h-12 mb-3 opacity-20" />
                <p className="text-sm font-bold">No assets in the gallery pipeline.</p>
              </div>
            ) : (
              <GalleryTable images={images} onDelete={handleDelete} />
            )}
          </div>

        </div>
      </div>
    </AdminLayout>
  );
}