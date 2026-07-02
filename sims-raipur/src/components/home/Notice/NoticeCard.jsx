export default function NoticeCard({ item }) {
  // मान लेते हैं कि आपके पास urgent या important जैसी फील्ड हो सकती है
  const isUrgent = item.isUrgent || item.type?.toLowerCase() === 'exam';

  return (
    <div className="group relative flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-white p-5 border border-slate-100 shadow-[0_2px_8px_-2px_rgba(148,163,184,0.05)] transition-all duration-300 hover:shadow-[0_12px_24px_-8px_rgba(15,23,42,0.08)] hover:border-slate-200/80">
      
      {/* 2026 Detail: टाइमलाइन के साथ सिंक करने के लिए डेस्कटॉप पर एक छोटा पॉइंटर डॉट */}
      <div className="absolute -left-[41px] top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-white border-4 border-blue-600 hidden md:block group-hover:scale-125 transition-transform duration-300" />

      {/* Left / Main Content Content */}
      <div className="flex-grow space-y-2">
        
        {/* Meta Row: Type Badge + Date */}
        <div className="flex flex-wrap items-center gap-3">
          
          {/* Dynamic Category Badge */}
          <span className={`inline-flex items-center rounded-lg px-2.5 py-0.5 text-xs font-semibold tracking-wide border ${
            isUrgent 
              ? "bg-rose-50 text-rose-600 border-rose-100" 
              : "bg-blue-50 text-blue-600 border-blue-100"
          }`}>
            {item.type || "General"}
          </span>

          {/* Date with modern format and subtle icon */}
          <span className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
            <svg className="w-3.5 h-3.5 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            {item.date}
          </span>

        </div>

        {/* Notice Title */}
        <h3 className="text-base sm:text-lg font-bold text-slate-800 tracking-tight leading-snug group-hover:text-blue-600 transition-colors duration-200">
          {item.title}
        </h3>

      </div>

      {/* Right Content / Action Button */}
      {/* (मोबाइल पर फुल-विड्थ और डेस्कटॉप पर अपनी फिक्स्ड विड्थ में) */}
      <div className="shrink-0 max-sm:w-full">
        <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-slate-50 hover:bg-blue-600 text-slate-700 hover:text-white font-semibold text-sm px-5 py-2.5 sm:py-3 transition-all duration-300 cursor-pointer border border-slate-200/60 hover:border-blue-600 group/btn shadow-sm hover:shadow-md hover:shadow-blue-600/10">
          <span>View Details</span>
          {/* Arrow Icon which slides right on button hover */}
          <svg className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

    </div>
  );
}