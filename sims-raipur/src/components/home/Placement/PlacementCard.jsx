export default function PlacementCard({ item }) {
  const Icon = item.icon;

  return (
    <div className="group relative rounded-2xl bg-white p-6 sm:p-8 text-center border border-slate-200/50 shadow-[0_4px_20px_-4px_rgba(148,163,184,0.08)] transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(15,23,42,0.12)] hover:border-slate-300/80 overflow-hidden select-none">
      
      {/* 2026 Detail: कार्ड होवर होने पर बैकग्राउंड में एक बहुत ही सटल सॉफ्ट ग्लो इफ़ेक्ट */}
      <div className="absolute -top-24 -left-24 w-48 h-48 rounded-full bg-blue-50/40 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      {/* 1. Dynamic Icon Container */}
      {/* (होवर करने पर आइकॉन ऊपर की तरफ बाउंस/स्लाइड होगा और कलर चेंज करेगा) */}
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-slate-50 text-slate-700 border border-slate-100 mb-6 transition-all duration-500 ease-out group-hover:bg-blue-600 group-hover:text-white group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-blue-600/20">
        <Icon className="text-3xl transition-transform duration-500 ease-out group-hover:rotate-3" />
      </div>

      {/* 2. Balanced Title Typography */}
      {/* (text-4xl को बदलकर रिस्पॉन्सिव text-2xl/3xl किया गया है ताकि लंबा डेटा भी न टूटे) */}
      <h3 className="text-2xl sm:text-3xl font-black text-slate-800 tracking-tight transition-colors duration-300 group-hover:text-blue-600">
        {item.title}
      </h3>

      {/* 3. Subtitle / Description */}
      <p className="mt-2.5 text-sm font-medium text-slate-500 leading-relaxed max-w-[200px] mx-auto">
        {item.subtitle}
      </p>

    </div>
  );
}