import { useState } from "react";
import AdminLayout from "../../components/admin/AdminLayout";
// प्रीमियम डैशबोर्ड वाइब्स के लिए आवश्यक आइकॉन्स
import { Sliders, Save, Building, ShieldAlert, Globe, Percent } from "lucide-react";
import toast from "react-hot-toast";

export default function Settings() {
  const [activeTab, setActiveTab] = useState("general");
  const [isSaving, setIsSaving] = useState(false);

  // ग्लोबल वेबसाइट कॉन्फ़िगरेशन स्टेट
  const [config, setConfig] = useState({
    instituteName: "SIMS Raipur",
    helpline: "+91 771XX XXXXX",
    supportEmail: "info@simsraipur.in",
    maintenanceMode: false,
    admissionTaxPercentage: "18",
    metaTitle: "SIMS | Science and Management Studies"
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setConfig({
      ...config,
      [name]: type === "checkbox" ? checked : value
    });
  };

  const handleSaveSettings = (e) => {
    e.preventDefault();
    setIsSaving(true);
    
    // नेटवर्क सिमुलेशन लूप
    setTimeout(() => {
      setIsSaving(false);
      toast.success("Global configurations saved successfully!");
    }, 1000);
  };

  return (
    <AdminLayout>
      <div className="p-4 sm:p-6 max-w-[1200px] mx-auto font-sans">
        
        {/* 1. Header Engine */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 border-b border-slate-100 pb-5">
          <div>
            <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-2">
              <Sliders className="text-blue-600 w-6 h-6" /> System Settings Matrix
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 font-medium mt-1">
              Configure environment variables, portal variables, and public system parameters.
            </p>
          </div>
        </div>

        {/* 2. Horizontal Tab System Ribbon */}
        <div className="flex gap-2 border-b border-slate-200 mb-6">
          <button
            onClick={() => setActiveTab("general")}
            className={`pb-3 text-xs sm:text-sm font-bold tracking-tight transition-all relative px-2 cursor-pointer ${
              activeTab === "general" ? "text-blue-600 font-extrabold" : "text-slate-400 hover:text-slate-600"
            }`}
          >
            General Settings
            {activeTab === "general" && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full" />}
          </button>
          <button
            onClick={() => setActiveTab("seo")}
            className={`pb-3 text-xs sm:text-sm font-bold tracking-tight transition-all relative px-2 cursor-pointer ${
              activeTab === "seo" ? "text-blue-600 font-extrabold" : "text-slate-400 hover:text-slate-600"
            }`}
          >
            SEO & Metadata
            {activeTab === "seo" && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full" />}
          </button>
        </div>

        {/* 3. Main Form Config */}
        <form onSubmit={handleSaveSettings} className="space-y-6">
          
          {activeTab === "general" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Box 1: Institute Meta */}
              <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-wider flex items-center gap-2 mb-2">
                  <Building className="w-4 h-4 text-slate-400" /> Institution Identity
                </h3>
                
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">Corporate Name</label>
                  <input type="text" name="instituteName" value={config.instituteName} onChange={handleInputChange} className="w-full text-xs sm:text-sm px-3 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500 font-medium text-slate-700" required />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">Admission Helpdesk Ledger</label>
                  <input type="text" name="helpline" value={config.helpline} onChange={handleInputChange} className="w-full text-xs sm:text-sm px-3 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500 font-medium text-slate-700" required />
                </div>
              </div>

              {/* Box 2: System Control Toggles */}
              <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-wider flex items-center gap-2 mb-2">
                  <ShieldAlert className="w-4 h-4 text-slate-400" /> Operational Overrides
                </h3>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">Gateway Operations Email</label>
                  <input type="email" name="supportEmail" value={config.supportEmail} onChange={handleInputChange} className="w-full text-xs sm:text-sm px-3 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500 font-medium text-slate-700" required />
                </div>

                {/* Maintenance Mode Toggle UI */}
                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100 mt-2">
                  <div>
                    <h4 className="text-xs font-bold text-slate-700">System Maintenance Mode</h4>
                    <p className="text-[10px] text-slate-400 font-medium mt-0.5">Locks public routes and returns 503 error mesh.</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer select-none">
                    <input type="checkbox" name="maintenanceMode" checked={config.maintenanceMode} onChange={handleInputChange} className="sr-only peer" />
                    <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              </div>

            </div>
          )}

          {activeTab === "seo" && (
            <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-100 shadow-sm max-w-2xl space-y-4">
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-wider flex items-center gap-2 mb-2">
                <Globe className="w-4 h-4 text-slate-400" /> Search Engine Parameters
              </h3>
              
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">Global Meta Title</label>
                <input type="text" name="metaTitle" value={config.metaTitle} onChange={handleInputChange} className="w-full text-xs sm:text-sm px-3 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500 font-medium text-slate-700" required />
              </div>
            </div>
          )}

          {/* Persistent Action Save Controller Bar */}
          <div className="pt-4 border-t border-slate-100 flex justify-end">
            <button
              type="submit"
              disabled={isSaving}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-bold rounded-xl text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-600/10 transition-all duration-150 cursor-pointer disabled:opacity-50"
            >
              {isSaving ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Syncing Ledger...</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  <span>Commit Configurations</span>
                </>
              )}
            </button>
          </div>

        </form>
      </div>
    </AdminLayout>
  );
}