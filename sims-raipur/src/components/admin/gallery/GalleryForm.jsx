import { useState } from "react";
import toast from "react-hot-toast";
import { uploadGalleryImage } from "../../../services/galleryService";
import { Upload, Image as ImageIcon, X } from "lucide-react";

export default function GalleryForm({ onImageAdded }) {
  const [title, setTitle] = useState("");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;

    // फाइल टाइप वैलिडेशन
    if (!selectedFile.type.startsWith("image/")) {
      toast.error("Only image files are allowed");
      return;
    }

    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file || !title) {
      toast.error("Please provide both title and image");
      return;
    }

    try {
      setUploading(true);
      await uploadGalleryImage(file, title, (p) => setProgress(p));
      
      toast.success("Image uploaded successfully!");
      setTitle("");
      setFile(null);
      setPreview(null);
      onImageAdded();
    } catch (error) {
      toast.error("Upload failed");
    } finally {
      setUploading(false);
    }
  };

  return (
    <form onSubmit={handleUpload} className="space-y-4">
      {/* Title Input */}
      <div>
        <label className="text-xs font-bold text-slate-500 uppercase ml-1 mb-1 block">Media Title</label>
        <input
          type="text"
          placeholder="Enter image caption..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 outline-none focus:ring-2 focus:ring-blue-600 transition-all"
        />
      </div>

      {/* File Upload Area */}
      <div>
        <label className="text-xs font-bold text-slate-500 uppercase ml-1 mb-1 block">Source File</label>
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer"
        />
      </div>

      {/* Preview Section */}
      {preview && (
        <div className="relative w-full h-48 rounded-xl overflow-hidden border border-slate-200">
          <img src={preview} alt="preview" className="w-full h-full object-cover" />
          <button 
            type="button"
            onClick={() => {setPreview(null); setFile(null);}}
            className="absolute top-2 right-2 bg-black/50 p-1.5 rounded-full text-white hover:bg-black/70"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Progress Bar */}
      {uploading && (
        <div className="space-y-1">
          <div className="flex justify-between text-[10px] font-bold text-slate-500 uppercase">
            <span>Uploading...</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
            <div className="h-2 rounded-full bg-blue-600 transition-all duration-300" style={{ width: `${progress}%` }} />
          </div>
        </div>
      )}

      {/* Upload Button */}
      <button
        disabled={uploading}
        className="w-full flex items-center justify-center gap-2 rounded-xl bg-blue-900 py-3 text-white font-bold hover:bg-blue-950 transition-all disabled:opacity-50"
      >
        <Upload className="w-4 h-4" />
        {uploading ? "Processing Asset..." : "Confirm Upload"}
      </button>
    </form>
  );
}