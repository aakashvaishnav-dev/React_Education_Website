import PropTypes from "prop-types";
import { HiOutlineInbox } from "react-icons/hi2"; // 2026 Modern Outline Icon Style

export default function EmptyState({ 
  title = "No Records Found", 
  subtitle = "There is currently no information available in this section. Please check back later.",
  icon: Icon = HiOutlineInbox,
  showIcon = true
}) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center max-w-md mx-auto animate-fade-in">
      
      {/* Icon Layer Container */}
      {showIcon && (
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-slate-50 text-slate-400 mb-5 border border-slate-100/80 shadow-inner">
          <Icon className="text-3xl stroke-[1.5]" />
        </div>
      )}

      {/* Main Contextual Heading */}
      <h3 className="text-lg sm:text-xl font-bold text-slate-700 tracking-tight">
        {title}
      </h3>

      {/* Dynamic Subtitle */}
      <p className="mt-2 text-sm sm:text-base font-medium text-slate-400 leading-relaxed">
        {subtitle}
      </p>
      
    </div>
  );
}

// Components Validation Layer for 2026 Scale
EmptyState.propTypes = {
  title: PropTypes.string,
  subtitle: PropTypes.string,
  icon: PropTypes.elementType,
  showIcon: PropTypes.bool,
};