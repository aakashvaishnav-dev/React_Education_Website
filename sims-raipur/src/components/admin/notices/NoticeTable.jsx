import NoticeRow from "./NoticeRow";
import { ClipboardList } from "lucide-react";

export default function NoticeTable({ notices, onDelete, onEdit }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
      
      {/* Table Header */}
      <div className="px-6 py-5 border-b border-slate-50 flex items-center justify-between">
        <h2 className="text-sm font-bold text-slate-700 uppercase tracking-wider flex items-center gap-2">
          <ClipboardList className="w-4 h-4 text-blue-600" />
          Notice History ({notices.length})
        </h2>
      </div>

      {/* Table Structure */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-slate-400 text-xs uppercase tracking-wider">
              <th className="px-4 py-3 font-bold">Title</th>
              <th className="px-4 py-3 font-bold">Date</th>
              <th className="px-4 py-3 font-bold text-right">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-50">
            {notices.length > 0 ? (
              notices.map((notice) => (
                <NoticeRow
                  key={notice.id}
                  notice={notice}
                  onDelete={onDelete}
                  onEdit={onEdit}
                />
              ))
            ) : (
              <tr>
                <td colSpan="3" className="px-6 py-10 text-center text-slate-400 font-medium">
                  No active notices found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}