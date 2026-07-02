export default function TestimonialCard({ item }) {
  // अगर डेटा में रेटिंग न हो, तो डिफ़ॉल्ट 5 स्टार मान लेंगे
  const rating = item.rating || 5; 

  return (
    <div className="group relative rounded-2xl bg-white p-6 sm:p-7 border border-slate-100 shadow-[0_4px_20px_-4px_rgba(148,163,184,0.06)] transition-all duration-500 ease-out hover:shadow-[0_20px_40px_-15px_rgba(15,23,42,0.08)] hover:border-slate-200/80 h-full flex flex-col justify-between select-none overflow-hidden">
      
      {/* Decorative Card Blur Background Corner Effect */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-blue-50/40 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      <div>
        {/* 1. Dynamic SVG Star Rating */}
        <div className="flex items-center gap-1 mb-4">
          {[...Array(5)].map((_, i) => (
            <svg
              key={i}
              className={`w-4 h-4 transition-transform duration-300 group-hover:scale-110`}
              style={{ transitionDelay: `${i * 30}ms` }}
              fill={i < rating ? "#f59e0b" : "#e2e8f0"} // Amber-500 or Slate-200
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>

        {/* 2. Review Text Layer */}
        {/* (line-clamp और क्लीन लीडिंग का इस्तेमाल किया है ताकि बड़ा रिव्यू भी सुंदर लगे) */}
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-medium tracking-wide">
          “{item.review}”
        </p>
      </div>

      {/* 3. Student Info Profile Section */}
      <div className="flex items-center gap-3.5 mt-6 pt-5 border-t border-slate-100/80">
        <div className="relative shrink-0">
          <img
            src={item.image}
            alt={item.name}
            className="h-11 w-11 sm:h-12 sm:w-12 rounded-full object-cover ring-2 ring-slate-100 group-hover:ring-blue-600/20 transition-all duration-300"
            loading="lazy"
          />
          {/* Decorative mini badge inside profile image circle */}
          <div className="absolute -bottom-1 -right-1 bg-blue-600 rounded-full p-0.5 text-white shadow-sm">
            <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>

        <div className="overflow-hidden">
          <h4 className="text-sm sm:text-base font-bold text-slate-800 tracking-tight truncate">
            {item.name}
          </h4>
          <p className="text-xs font-semibold text-slate-400 truncate mt-0.5">
            {item.course} {item.batch && `• Batch of ${item.batch}`}
          </p>
        </div>
      </div>

    </div>
  );
}