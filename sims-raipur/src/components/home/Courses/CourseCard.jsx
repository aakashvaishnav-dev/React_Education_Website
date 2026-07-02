import Button from "../../common/Button";

export default function CourseCard({ course }) {
  return (
    <div className="group relative flex flex-col justify-between h-full overflow-hidden rounded-2xl bg-white border border-slate-100 shadow-[0_4px_20px_-4px_rgba(148,163,184,0.12)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(15,23,42,0.15)] hover:border-slate-200">
      
      {/* 1. Image Wrapper with Zoom & Badge Feature */}
      <div className="relative h-52 w-full overflow-hidden bg-slate-100">
        <img
          src={course.image}
          alt={course.shortName}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          loading="lazy" // Performance Optimization के लिए
        />
        {/* Modern Trend: इमेज के ऊपर कैटेगरी या टाइप का छोटा टैग */}
        <span className="absolute top-4 left-4 inline-flex items-center rounded-lg bg-slate-950/70 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-md">
          {course.category || "Hot & Popular"}
        </span>
      </div>

      {/* 2. Content Body */}
      <div className="flex flex-col flex-grow p-5 sm:p-6">
        
        {/* Short Name / Code Display */}
        <span className="text-xs font-bold uppercase tracking-wider text-amber-500 mb-1">
          {course.shortName}
        </span>

        {/* Course Title with line-clamp to keep alignment perfect */}
        <h3 className="text-lg sm:text-xl font-bold text-slate-900 line-clamp-2 transition-colors duration-300 group-hover:text-blue-600 min-h-[3.5rem]">
          {course.title}
        </h3>

        {/* Divider */}
        <div className="my-4 border-t border-dashed border-slate-100" />

        {/* Meta Details Layout (2026 UX Trend: Grid/Flex with icons) */}
        <div className="flex items-center justify-between text-xs sm:text-sm text-slate-500 mb-6 font-medium">
          <div className="flex items-center gap-1.5">
            {/* Clock Icon */}
            <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{course.duration}</span>
          </div>

          <div className="flex items-center gap-1.5">
            {/* Users Icon - Live Status representation */}
            <svg className="w-4 h-4 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            <span className="text-emerald-600">Active Learning</span>
          </div>
        </div>

        {/* 3. Action Button (Pushed to bottom using mt-auto) */}
        <div className="mt-auto">
          <Button
            variant="secondary"
            className="w-full justify-center rounded-xl py-3 text-sm font-semibold transition-all duration-300 shadow-sm group-hover:bg-slate-900 group-hover:text-white cursor-pointer"
          >
            Learn More
          </Button>
        </div>

      </div>
    </div>
  );
}