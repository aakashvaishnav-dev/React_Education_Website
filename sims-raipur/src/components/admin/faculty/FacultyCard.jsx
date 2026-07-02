import { Pencil, Trash2, Star } from "lucide-react";

export default function FacultyCard({ item, onEdit, onDelete }) {
  return (
    <div className="group relative bg-white rounded-2xl border border-slate-100 p-5 shadow-sm hover:shadow-lg transition-all duration-300">
      
      {/* Image Container with Overlay */}
      <div className="relative h-48 w-full rounded-xl overflow-hidden mb-4">
        <img
          src={item.imageUrl}
          alt={item.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {item.featured && (
          <div className="absolute top-2 right-2 bg-amber-400 text-black px-2 py-1 rounded-lg text-[10px] font-black uppercase flex items-center gap-1 shadow-sm">
            <Star className="w-3 h-3 fill-current" /> Featured
          </div>
        )}
      </div>

      {/* Info Section */}
      <div className="space-y-1">
        <h3 className="text-lg font-black text-slate-800 leading-tight">
          {item.name}
        </h3>
        <p className="text-sm font-bold text-blue-600 uppercase tracking-wide">
          {item.department}
        </p>
        <p className="text-xs text-slate-400 font-medium italic">
          {item.designation}
        </p>
      </div>

      {/* Actions */}
      <div className="mt-6 flex items-center gap-2">
        <button
          onClick={() => onEdit(item)}
          className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-slate-50 py-2.5 text-xs font-bold text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition-all cursor-pointer"
        >
          <Pencil className="w-3.5 h-3.5" /> Edit
        </button>
        <button
          onClick={() => onDelete(item)}
          className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-slate-50 py-2.5 text-xs font-bold text-slate-700 hover:bg-red-50 hover:text-red-600 transition-all cursor-pointer"
        >
          <Trash2 className="w-3.5 h-3.5" /> Delete
        </button>
      </div>
    </div>
  );
}