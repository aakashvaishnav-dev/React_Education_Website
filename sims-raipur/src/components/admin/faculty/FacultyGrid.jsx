import FacultyCard from "./FacultyCard";
import { Users } from "lucide-react";

export default function FacultyGrid({ list, onEdit, onDelete }) {
  return (
    <>
      {/* Grid container with better responsive spacing */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {list.length > 0 ? (
          list.map((item) => (
            <FacultyCard
              key={item.id}
              item={item}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))
        ) : (
          /* Empty State */
          <div className="col-span-full flex flex-col items-center justify-center py-20 text-slate-400">
            <Users className="w-16 h-16 mb-4 opacity-20" />
            <p className="text-sm font-bold uppercase tracking-widest">
              No faculty profiles registered yet.
            </p>
          </div>
        )}
      </div>
    </>
  );
}