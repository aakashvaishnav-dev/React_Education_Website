export default function GalleryRow({ item, onDelete }) {
  return (
    <tr className="border-b border-slate-50 hover:bg-slate-50 transition-colors duration-150 group">
      
      {/* Image Preview Column */}
      <td className="px-4 py-3">
        <div className="h-16 w-16 sm:h-20 sm:w-20 rounded-xl overflow-hidden shadow-sm border border-slate-100">
          <img
            src={item.imageUrl}
            alt={item.title || "Gallery Item"}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
        </div>
      </td>

      {/* Title Column */}
      <td className="px-4 py-3 font-bold text-slate-700">
        {item.title}
      </td>

      {/* Actions Column */}
      <td className="px-4 py-3 text-right">
        <button
          onClick={() => onDelete(item)}
          className="inline-flex items-center gap-2 rounded-lg bg-red-50 px-4 py-2 text-xs font-bold text-red-600 hover:bg-red-100 transition-all cursor-pointer"
        >
          Remove
        </button>
      </td>
      
    </tr>
  );
}