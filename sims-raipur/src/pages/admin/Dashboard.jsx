import { useEffect, useState } from "react";
import { signOut } from "firebase/auth";
import { auth } from "../../firebase/firebaseConfig";
import { useNavigate } from "react-router-dom";
import AdminLayout from "../../components/admin/AdminLayout";
import DashboardCard from "../../components/admin/DashboardCard";
import { getDashboardStats } from "../../services/dashboardService";
import dashboardMeta from "../../data/dashboardMeta";
import toast from "react-hot-toast";
import SkeletonCard from "../../components/ui/SkeletonCard";
import EmptyState from "../../components/ui/EmptyState";

import { LogOut, LayoutDashboard, ShieldCheck, RefreshCw, Activity } from "lucide-react";

export default function Dashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lastSynced, setLastSynced] = useState(new Date().toLocaleTimeString());

  const loadStats = async () => {
    setLoading(true);
    try {
      const data = await getDashboardStats();
      setStats(data || []);
      setLastSynced(new Date().toLocaleTimeString());
    } catch (error) {
      toast.error("Failed to sync matrix stats");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStats();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast.success("Session terminated");
      navigate("/admin", { replace: true });
    } catch (error) {
      toast.error("Logout failed");
    }
  };

  const formattedStats = stats.map((item) => {
    const meta = dashboardMeta[item.name] || {};
    return {
      id: item.name,
      title: meta.title || item.name,
      count: item.count,
      icon: meta.icon,
      color: meta.color // DashboardCard में रंग कंट्रोल करने के लिए
    };
  });

  return (
    <AdminLayout title="System Overview">
      <div className="p-4 sm:p-6 max-w-[1600px] mx-auto font-sans">
        
        {/* 1. Header & Sync Control */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-black text-slate-800">Welcome Back, Admin</h2>
            <p className="text-sm text-slate-400 font-medium">Monitoring SIMS campus digital ecosystem.</p>
          </div>
          
          <div className="flex items-center gap-3">
            <button 
              onClick={loadStats}
              className="flex items-center gap-2 px-4 py-2 text-xs font-bold text-slate-600 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
              Sync Data
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 text-xs font-bold text-white bg-blue-900 rounded-xl hover:bg-slate-950 transition-all cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" /> Logout
            </button>
          </div>
        </div>

        {/* 2. Telemetry Section */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-emerald-500" />
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Real-time Metrics</h3>
          </div>
          <p className="text-[10px] font-bold text-slate-400 uppercase italic">Last Sync: {lastSynced}</p>
        </div>

        {/* 3. Grid Logic */}
        {loading ? (
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((i) => <SkeletonCard key={i} />)}
          </div>
        ) : formattedStats.length === 0 ? (
          <EmptyState title="System heartbeat inactive" />
        ) : (
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {formattedStats.map((item) => (
              <DashboardCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}