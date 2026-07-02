import { NavLink, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../../firebase/firebaseConfig";

import {
  FaTachometerAlt,
  FaBook,
  FaBullhorn,
  FaCalendarAlt,
  FaImages,
  FaUserTie,
  FaCommentDots,
  FaCog,
  FaSignOutAlt,
  FaTimes, // मोबाइल पर क्लोज करने के लिए
} from "react-icons/fa";
import toast from "react-hot-toast";

export default function AdminSidebar({ isOpen, setIsOpen }) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    if (!window.confirm("Are you sure you want to end your administration session?")) return;
    try {
      await signOut(auth);
      toast.success("Logged out successfully");
      navigate("/admin");
    } catch (error) {
      toast.error("Failed to terminate session safely");
    }
  };

  // एक्टिव लिंक्स के लिए और भी प्रीमियम शेड्स और ट्रांसफॉर्म्स
  const linkClass = ({ isActive }) =>
    isActive
      ? "flex items-center gap-3 rounded-xl bg-blue-900 px-4 py-3 text-xs sm:text-sm font-bold text-white shadow-md shadow-blue-900/20 translate-x-1 transition-all duration-200 select-none"
      : "flex items-center gap-3 rounded-xl px-4 py-3 text-xs sm:text-sm font-semibold text-slate-500 hover:bg-slate-50 hover:text-slate-900 transition-all duration-150 select-none";

  return (
    <>
      {/* 1. Mobile Backdrop Blur Shadow (केवल मोबाइल पर दिखेगा जब साइडबार खुला हो) */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm lg:hidden transition-opacity"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* 2. Main Executive Navigation Drawer */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-50 flex h-screen w-64 flex-col justify-between border-r border-slate-100 bg-white p-5 shadow-xl transition-transform duration-300 ease-in-out
          lg:sticky lg:top-0 lg:translate-x-0
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Top Control Block */}
        <div>
          {/* Header & Mobile Close Action */}
          <div className="mb-8 flex items-center justify-between border-b border-slate-50 pb-4">
            <div>
              <h1 className="text-lg font-black text-blue-900 tracking-tight">
                SIMS Raipur
              </h1>
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-0.5">
                Admin Console
              </p>
            </div>
            {/* मोबाइल क्लोज बटन */}
            <button
              onClick={() => setIsOpen(false)}
              className="rounded-lg p-2 text-slate-400 hover:bg-slate-50 hover:text-slate-700 lg:hidden cursor-pointer"
              aria-label="Close navigation sidebar"
            >
              <FaTimes className="w-4 h-4" />
            </button>
          </div>

          {/* Core Navigation Cluster */}
          <nav className="space-y-1.5 overflow-y-auto max-h-[calc(100vh-180px)] pr-1">
            <NavLink to="/admin/dashboard" className={linkClass} onClick={() => setIsOpen(false)}>
              <FaTachometerAlt className="w-4 h-4" /> Dashboard
            </NavLink>

            <NavLink to="/admin/courses" className={linkClass} onClick={() => setIsOpen(false)}>
              <FaBook className="w-4 h-4" /> Courses
            </NavLink>

            <NavLink to="/admin/notices" className={linkClass} onClick={() => setIsOpen(false)}>
              <FaBullhorn className="w-4 h-4" /> Notices
            </NavLink>

            <NavLink to="/admin/events" className={linkClass} onClick={() => setIsOpen(false)}>
              <FaCalendarAlt className="w-4 h-4" /> Events
            </NavLink>

            <NavLink to="/admin/gallery" className={linkClass} onClick={() => setIsOpen(false)}>
              <FaImages className="w-4 h-4" /> Gallery
            </NavLink>

            <NavLink to="/admin/faculty" className={linkClass} onClick={() => setIsOpen(false)}>
              <FaUserTie className="w-4 h-4" /> Faculty
            </NavLink>

            <NavLink to="/admin/testimonials" className={linkClass} onClick={() => setIsOpen(false)}>
              <FaCommentDots className="w-4 h-4" /> Testimonials
            </NavLink>

            <NavLink to="/admin/settings" className={linkClass} onClick={() => setIsOpen(false)}>
              <FaCog className="w-4 h-4" /> Settings
            </NavLink>
          </nav>
        </div>

        {/* Bottom Control Block: Safe Logout Activation */}
        <button
          onClick={handleLogout}
          className="flex items-center justify-center gap-3 w-full rounded-xl bg-red-50 text-red-600 border border-red-100 py-3 text-xs sm:text-sm font-bold shadow-sm shadow-red-500/5 hover:bg-red-600 hover:text-white transition-all duration-200 cursor-pointer"
        >
          <FaSignOutAlt className="w-3.5 h-3.5" /> Terminate Session
        </button>
      </aside>
    </>
  );
}