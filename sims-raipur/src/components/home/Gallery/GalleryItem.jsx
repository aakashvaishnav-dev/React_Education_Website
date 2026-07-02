export default function GalleryItem({ item, isLarge }) {
  return (
    <div className="group relative w-full h-full overflow-hidden rounded-2xl bg-slate-100 shadow-[0_4px_12px_-2px_rgba(15,23,42,0.06)] border border-slate-100 transition-all duration-500 ease-out hover:shadow-[0_20px_30px_-10px_rgba(15,23,42,0.15)] select-none">
      
      {/* 1. Image Layer */}
      {/* (Bento Layout में फिट होने के लिए 'h-64' हटाकर 'h-full' किया गया है) */}
      <img
        src={item.image}
        alt={item.title || "Campus Life"}
        className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
          // अगर बेंटो ग्रिड एक्टिव नहीं है (यानी मोबाइल पर), तो एक मिनिमम हाइट सेट कर दी है
          !isLarge ? "min-h-[220px]" : "min-h-[300px] md:min-h-full"
        }`}
        loading="lazy"
      />

      {/* 2. 2026 Trend: Glassmorphism Gradient Overlay */}
      {/* (सिर्फ ब्लैक ओवरले के बजाय, नीचे से डार्क ग्रेडिएंट और ब्लर इफेक्ट जो टेक्स्ट को साफ़ दिखाता है) */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-400 ease-in-out backdrop-blur-[2px] flex flex-col justify-end p-5 sm:p-6">
        
        {/* Category Tag inside Overlay (Optional) */}
        {item.category && (
          <span className="inline-block self-start text-[10px] font-bold uppercase tracking-wider text-blue-400 mb-1.5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-75">
            {item.category}
          </span>
        )}

        {/* Title with Slide-up Micro-animation */}
        <h4 className="text-base sm:text-lg font-bold text-white leading-tight translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
          {item.title}
        </h4>

        {/* Action/View Icon */}
        <div className="absolute top-4 right-4 p-2 rounded-xl bg-white/10 backdrop-blur-md border border-white/10 text-white opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 delay-150 max-md:hidden">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
          </svg>
        </div>

      </div>
    </div>
  );
}