export default function EventCard({ item }) {
  // मान लेते हैं कि आपके पास item.date में पूरी स्ट्रिंग है (जैसे: "15 July 2026" या "July 15")
  // हम तारीख को और खूबसूरत दिखाने के लिए उसे स्प्लिट कर सकते हैं या डायरेक्ट दिखा सकते हैं।
  // यहाँ हम एक क्लीनर लेआउट का इस्तेमाल करेंगे।

  return (
    <div className="group relative flex flex-col justify-between h-full overflow-hidden rounded-2xl bg-white border border-slate-100 p-5 sm:p-6 shadow-[0_4px_20px_-4px_rgba(148,163,184,0.08)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(15,23,42,0.12)] hover:border-slate-200">
      
      {/* Top Meta: Status Indicator & Tag */}
      <div className="flex items-center justify-between mb-4">
        <span className="inline-flex items-center gap-1 py-1 px-2.5 rounded-md text-xs font-semibold bg-blue-50 text-blue-600 border border-blue-100">
          {item.category || "Campus Event"}
        </span>
        {/* Live / Upcoming Pulse indicator */}
        <span className="flex h-2 w-2 relative">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
        </span>
      </div>

      {/* Main Content Area */}
      <div className="flex-grow">
        
        {/* Title with Smooth Hover Text Color Change */}
        <h3 className="text-xl font-bold text-slate-900 tracking-tight leading-snug group-hover:text-blue-600 transition-colors duration-300 line-clamp-2">
          {item.title}
        </h3>

        {/* Description with restriction to prevent alignment breaks */}
        <p className="mt-3 text-sm text-slate-600 leading-relaxed line-clamp-3">
          {item.description}
        </p>

        {/* Divider */}
        <div className="my-5 border-t border-dashed border-slate-100" />

        {/* Metadata Grid (Icons replacing Emojis) */}
        <div className="space-y-2.5 text-xs sm:text-sm font-medium text-slate-500">
          
          {/* Date Row */}
          <div className="flex items-center gap-2.5">
            <svg className="w-4 h-4 text-slate-400 group-hover:text-blue-500 transition-colors duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span>{item.date}</span>
          </div>

          {/* Location Row */}
          <div className="flex items-center gap-2.5">
            <svg className="w-4 h-4 text-slate-400 group-hover:text-rose-500 transition-colors duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="line-clamp-1">{item.location}</span>
          </div>

        </div>

      </div>

      {/* Action Button: Dynamic Micro-Interaction */}
      <div className="mt-6">
        <button className="group/btn relative w-full inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white py-3 px-4 text-sm font-semibold text-slate-900 shadow-sm transition-all duration-300 hover:bg-slate-900 hover:text-white hover:border-slate-900 cursor-pointer">
          <span>Register Now</span>
          <svg className="ml-1.5 w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

    </div>
  );
}