export default function NoticeRow({ notice, onDelete, onEdit }) {
  return (
    <tr className="border-b border-slate-50 hover:bg-slate-50 transition-colors duration-150 group">
      
      {/* Title with potential Link */}
      <td className="px-4 py-4 font-bold text-slate-800">
        {notice.title}
        {notice.pdfUrl && (
          <span className="ml-2 inline-block px-2 py-0.5 rounded text-[10px] bg-blue-50 text-blue-600 uppercase font-black">
            PDF
          </span>
        )}
      </td>

      {/* Date */}
      <td className="px-4 py-4 text-slate-500 text-sm font-medium">
        {new Date(notice.date).toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
        })}
      </td>

      {/* Actions */}
      <td className="px-4 py-4 text-right space-x-2">
        <button
          onClick={() => onEdit(notice)}
          className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-200 transition-all cursor-pointer"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(notice.id)}
          className="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-bold text-red-600 hover:bg-red-100 transition-all cursor-pointer"
        >
          Delete
        </button>
      </td>
      
    </tr>
  );
}