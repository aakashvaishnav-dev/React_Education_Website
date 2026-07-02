import GalleryRow from "./GalleryRow";
import { Image as ImageIcon } from "lucide-react";

export default function GalleryTable({ images, onDelete }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
      
      {/* Table Header */}
      <div className="px-6 py-5 border-b border-slate-50 flex items-center justify-between">
        <h2 className="text-sm font-bold text-slate-700 uppercase tracking-wider flex items-center gap-2">
          <ImageIcon className="w-4 h-4 text-blue-600" />
          Gallery Assets ({images.length})
        </h2>
      </div>

      {/* Responsive Wrapper */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-slate-400 text-xs uppercase tracking-wider">
              <th className="px-4 py-3 font-bold">Image</th>
              <th className="px-4 py-3 font-bold">Title</th>
              <th className="px-4 py-3 font-bold text-right">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-50">
            {images.length > 0 ? (
              images.map((item) => (
                <GalleryRow
                  key={item.id}
                  item={item}
                  onDelete={onDelete}
                />
              ))
            ) : (
              <tr>
                <td colSpan="3" className="px-6 py-10 text-center text-slate-400 font-medium">
                  No images uploaded in the gallery.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}