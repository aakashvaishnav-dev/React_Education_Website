import { useState } from "react";
import AdminSidebar from "./AdminSidebar";
import AdminHeader from "./AdminHeader";

export default function AdminLayout({ children, title }) {
  // मोबाइल डिवाइसेस पर साइडबार को टॉगल (Open/Close) करने के लिए स्टेट
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans overflow-x-hidden">
      
      {/* 1. Global Admin Sidebar Navigation */}
      {/* (नोट: आप अपने Sidebar कंपोनेंट में isOpen और setIsOpen प्रॉप्स को पास करके मोबाइल ड्रॉवर कंट्रोल कर सकते हैं) */}
      <AdminSidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

      {/* 2. Main Executive Content Viewport */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* 3. Global Control Bar - Dynamic Title Passed Here */}
        <AdminHeader 
          title={title} 
          onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)} 
        />

        {/* 4. Core Dynamic Page Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 animate-fadeIn">
          {children}
        </main>

        {/* 5. Minimal Infrastructure Footer Footer Component */}
        <footer className="mt-auto py-4 border-t border-slate-100 text-center text-[10px] sm:text-xs font-semibold text-slate-400 select-none">
          © 2026 SIMS Raipur Core Matrix Engine. All rights reserved.
        </footer>

      </div>
    </div>
  );
}