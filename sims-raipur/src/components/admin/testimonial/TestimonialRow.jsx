export default function TestimonialRow({ item, onDelete, onEdit }) {
  return (
    <tr className="border-b border-slate-50 hover:bg-slate-50 transition-colors duration-150">
      
      {/* Name Column */}
      <td className="px-4 py-4 font-bold text-slate-800">
        {item.name}
      </td>

      {/* Course Column */}
      <td className="px-4 py-4 text-slate-600 text-sm">
        {item.course || <span className="italic text-slate-400">N/A</span>}
      </td>

      {/* Rating Column */}
      <td className="px-4 py-4 text-amber-400">
        <div className="flex items-center gap-0.5">
          {"★".repeat(item.rating || 0)}
          <span className="text-slate-300">{"★".repeat(5 - (item.rating || 0))}</span>
        </div>
      </td>

      {/* Review Column */}
      <td className="px-4 py-4 text-sm text-slate-500 max-w-xs truncate">
        {item.review}
      </td>

      {/* Actions Column */}
      <td className="px-4 py-4 text-right space-x-2">
        <button
          onClick={() => onEdit(item)}
          className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700 hover:bg-blue-100 transition-all"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(item)}
          className="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-bold text-red-600 hover:bg-red-100 transition-all"
        >
          Delete
        </button>
      </td>
      
    </tr>
  );
}