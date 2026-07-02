import { useEffect, useState } from "react";
import AdminLayout from "../../components/admin/AdminLayout";
import EventForm from "../../components/admin/events/EventForm";
import EventTable from "../../components/admin/events/EventTable";
import { getDocuments, deleteDocument } from "../../services/firestoreService";
import toast from "react-hot-toast";
import { CalendarDays, PlusCircle, LayoutList, RefreshCw } from "lucide-react";

export default function Events() {
  const [events, setEvents] = useState([]);
  const [editingEvent, setEditingEvent] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const loadEvents = async () => {
    setIsLoading(true);
    try {
      const data = await getDocuments("events");
      setEvents(data || []);
    } catch (error) {
      console.error("Event sync failure:", error);
      toast.error("Failed to sync event repository");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadEvents();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Confirm deletion of this campus event?")) return;

    try {
      await deleteDocument("events", id);
      toast.success("Event permanently archived");
      loadEvents();
    } catch (error) {
      toast.error("Deletion failed");
    }
  };

  return (
    <AdminLayout title="Event Management">
      <div className="p-4 sm:p-6 max-w-[1600px] mx-auto font-sans">
        
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 border-b border-slate-100 pb-5">
          <div>
            <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-2">
              <CalendarDays className="text-blue-600 w-6 h-6" /> Campus Event Pipeline
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 font-medium mt-1">
              Curate upcoming academic calendars, workshops, and extracurricular schedules.
            </p>
          </div>
          
          <button 
            onClick={loadEvents}
            className="flex items-center gap-2 px-4 py-2 text-xs font-bold text-slate-600 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`} />
            Refresh
          </button>
        </div>

        {/* Responsive Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          
          {/* Form Block */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm lg:sticky lg:top-6">
            <div className="flex items-center gap-2 mb-4 pb-2 border-b border-slate-50">
              <PlusCircle className="w-4 h-4 text-blue-600" />
              <h2 className="text-sm font-bold text-slate-700 uppercase tracking-wider">
                {editingEvent ? "Modify Calendar Entry" : "Schedule New Event"}
              </h2>
            </div>
            <EventForm
              onEventAdded={() => {
                loadEvents();
                setEditingEvent(null);
                toast.success(editingEvent ? "Event updated successfully" : "New event scheduled");
              }}
              editingEvent={editingEvent}
              setEditingEvent={setEditingEvent}
            />
          </div>

          {/* Table Block */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden min-h-[500px]">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center h-full py-20 text-slate-400">
                <RefreshCw className="w-8 h-8 animate-spin mb-3" />
                <p className="text-xs font-bold">Synchronizing events...</p>
              </div>
            ) : events.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full py-20 text-slate-400">
                <LayoutList className="w-12 h-12 mb-3 opacity-20" />
                <p className="text-sm font-bold">No events scheduled in the pipeline.</p>
              </div>
            ) : (
              <EventTable
                events={events}
                onDelete={handleDelete}
                onEdit={setEditingEvent}
              />
            )}
          </div>

        </div>
      </div>
    </AdminLayout>
  );
}