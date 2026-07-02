// सिर्फ जो आइकॉन्स आप इस्तेमाल कर रहे हैं, उन्हें ही इम्पोर्ट करें
import { LayoutDashboard } from "lucide-react";
import { FaQuestionCircle } from "react-icons/fa"; // फॉल-बैक सेफ्टी आइकॉन

export default function DashboardCard({ item }) {
  // 🛡️ फॉल-बैक सेफ्टी गार्ड: यदि आइकॉन मौजूद नहीं है, तो ऐप क्रैश होने के बजाय एक डिफ़ॉल्ट आइकॉन रेंडर होगा
  const Icon = item?.icon || FaQuestionCircle;

  // यदि आप प्रत्येक कार्ड को अलग रंग देना चाहते हैं (ऑप्शनल), तो item.color से आ सकता है
  const accentColor = item?.color || "text-blue-600 bg-blue-50 border-blue-100";

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 sm:p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/50 flex flex-col justify-between group font-sans">
      
      <div className="flex items-start justify-between gap-4">
        
        {/* Left Side: Meta Text Elements */}
        <div className="space-y-1 truncate">
          <p className="text-xs sm:text-sm font-bold text-slate-400 uppercase tracking-wider truncate">
            {item?.title || "Metrics"}
          </p>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight transition-colors duration-200 group-hover:text-blue-600">
            {item?.count ?? 0}
          </h2>
        </div>

        {/* Right Side: Wrapped Interactive Icon Vector */}
        <div className={`p-3 rounded-xl border shrink-0 transition-transform duration-300 group-hover:scale-110 ${accentColor}`}>
          <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
        </div>

      </div>

      {/* Optional: बॉटम में एक छोटा एक्शन या ट्रेंड लाइन जोड़ने के लिए जगह (वैकल्पिक) */}
      {item?.description && (
        <p className="mt-4 text-[11px] font-medium text-slate-400 border-t border-slate-50 pt-2 truncate">
          {item.description}
        </p>
      )}

    </div>
  );
}