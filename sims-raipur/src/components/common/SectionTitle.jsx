export default function SectionTitle({
  title,
  subtitle,
  badge,           // छोटा प्री-हेडर टैग (जैसे: "FEATURES", "UPDATES")
  align = "center", // 'center' या 'left' अलाइनमेंट कंट्रोल
  className = "",
}) {
  
  // अलाइनमेंट के आधार पर डायनेमिक क्लासेस
  const isLeft = align === "left";

  return (
    <div 
      className={`
        mb-10 sm:mb-12 
        ${isLeft ? "text-left max-w-3xl" : "text-center max-w-3xl mx-auto"} 
        ${className}
      `}
    >
      {/* 1. Optional Badge Vector */}
      {badge && (
        <span className="inline-block text-[10px] sm:text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100 mb-3">
          {badge}
        </span>
      )}

      {/* 2. Responsive Typography Heading */}
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-slate-950">
        {title}
      </h2>

      {/* 3. Subtitle Description Mesh */}
      {subtitle && (
        <p className="mt-3 text-xs sm:text-sm md:text-base text-slate-500 font-medium leading-relaxed">
          {subtitle}
        </p>
      )}

      {/* 4. Decorative Left Accent (केवल Left Alignment मोड में दिखेगा) */}
      {isLeft && (
        <div className="w-12 h-1 bg-blue-600 rounded-full mt-4" />
      )}
    </div>
  );
}