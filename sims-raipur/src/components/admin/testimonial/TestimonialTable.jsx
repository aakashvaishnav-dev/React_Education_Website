import TestimonialRow from "./TestimonialRow";
import { MessageSquare } from "lucide-react";

export default function TestimonialTable({ list, onDelete, onEdit }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
      
      {/* Table Header Section */}
      <div className="px-6 py-5 border-b border-slate-50 flex items-center justify-between">
        <h2 className="text-sm font-bold text-slate-700 uppercase tracking-wider flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-blue-600" />
          Testimonial Directory ({list.length})
        </h2>
      </div>

      {/* Responsive Table Container */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-slate-400 text-xs uppercase tracking-wider">
              <th className="px-4 py-3 font-bold">Student Name</th>
              <th className="px-4 py-3 font-bold">Course</th>
              <th className="px-4 py-3 font-bold">Rating</th>
              <th className="px-4 py-3 font-bold">Review Snippet</th>
              <th className="px-4 py-3 font-bold text-right">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-50">
            {list.length > 0 ? (
              list.map((item) => (
                <TestimonialRow
                  key={item.id}
                  item={item}
                  onDelete={onDelete}
                  onEdit={onEdit}
                />
              ))
            ) : (
              <tr>
                <td colSpan="5" className="px-6 py-10 text-center text-slate-400 font-medium">
                  No testimonials found in the database.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}