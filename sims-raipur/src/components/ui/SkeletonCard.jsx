import PropTypes from "prop-types";

export default function SkeletonCard({ hasImage = true }) {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-white p-5 shadow-sm border border-slate-100 flex flex-col gap-4">
      
      {/* Shimmer Wave Overlay Effect (CSS के ज़रिए मूविंग लाइट वेव) */}
      <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/40 to-transparent" />

      {/* 1. Optional Image/Thumbnail Placeholder */}
      {hasImage && (
        <div className="h-48 w-full rounded-xl bg-slate-200/80" />
      )}

      {/* 2. Title Placeholder */}
      <div className="space-y-2 mt-1">
        <div className="h-6 w-3/4 rounded-lg bg-slate-200" />
        {/* Subtitle / Category Badge Placeholder */}
        <div className="h-4 w-1/4 rounded-md bg-slate-200/60" />
      </div>

      {/* 3. Description/Body Lines */}
      <div className="space-y-2.5">
        <div className="h-3.5 w-full rounded bg-slate-200/70" />
        <div className="h-3.5 w-full rounded bg-slate-200/70" />
        <div className="h-3.5 w-2/3 rounded bg-slate-200/70" />
      </div>

      {/* 4. Footer/Button Action Placeholder */}
      <div className="mt-2 pt-3 border-t border-slate-50 flex justify-between items-center">
        <div className="h-4 w-20 rounded bg-slate-200/60" />
        <div className="h-8 w-24 rounded-lg bg-slate-200" />
      </div>

    </div>
  );
}

SkeletonCard.propTypes = {
  hasImage: PropTypes.bool,
};