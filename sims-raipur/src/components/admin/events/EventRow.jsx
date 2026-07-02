export default function EventRow({ event, onDelete, onEdit }) {
  // तारीख को सुंदर फॉर्मेट में बदलने के लिए
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
    });
  };

  return (
    <tr className="border-b border-slate-50 hover:bg-slate-50 transition-colors duration-150 group">
      
      {/* Title */}
      <td className="px-4 py-4 font-bold text-slate-800">
        {event.title}
      </td>

      {/* Venue */}
      <td className="px-4 py-4 text-slate-600 text-sm">
        {event.venue}
      </td>

      {/* Date */}
      <td className="px-4 py-4 text-slate-500 text-sm font-medium">
        {formatDate(event.date)}
      </td>

      {/* Time */}
      <td className="px-4 py-4 text-blue-600 text-sm font-bold">
        {event.time}
      </td>

      {/* Actions */}
      <td className="px-4 py-4 text-right space-x-2">
        <button
          onClick={() => onEdit(event)}
          className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition-all cursor-pointer"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(event.id)}
          className="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-bold text-red-600 hover:bg-red-100 transition-all cursor-pointer"
        >
          Delete
        </button>
      </td>
      
    </tr>
  );
}