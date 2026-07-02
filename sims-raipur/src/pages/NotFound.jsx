import { MoveLeft, HelpCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-md w-full text-center">
        
        {/* Visual Icon Matrix */}
        <div className="relative mx-auto w-24 h-24 bg-blue-50 rounded-3xl flex items-center justify-center border border-blue-100 shadow-sm animate-bounce duration-1000">
          <HelpCircle className="w-12 h-12 text-blue-600" />
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-amber-500"></span>
          </span>
        </div>

        {/* Error Typography */}
        <h1 className="mt-6 text-7xl sm:text-8xl font-black tracking-tight text-blue-950">
          404
        </h1>
        
        <h2 className="mt-3 text-xl sm:text-2xl font-bold text-slate-800 tracking-tight">
          Page Not Found
        </h2>
        
        <p className="mt-3 text-sm sm:text-base text-slate-500 font-medium leading-relaxed">
          Oops! The page you are looking for doesn't exist or has been moved to another matrix location under SIMS Raipur.
        </p>

        {/* Action Button */}
        <div className="mt-8">
          <a
            href="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-transparent text-sm font-bold rounded-xl text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-600/10 hover:shadow-lg transition-all duration-200 group cursor-pointer w-full sm:w-auto"
          >
            <MoveLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-200" />
            Back to Home
          </a>
        </div>

      </div>
    </div>
  );
}