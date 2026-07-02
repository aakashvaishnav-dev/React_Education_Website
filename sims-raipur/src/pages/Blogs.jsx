import { useState, useEffect } from "react";
import Container from "../components/common/Container";
import AnimatedSection from "../components/common/AnimatedSection";
import SkeletonCard from "../components/ui/SkeletonCard";
import EmptyState from "../components/ui/EmptyState";
import { HiOutlineCalendar, HiOutlineUser, HiOutlineArrowRight } from "react-icons/hi2";

export default function Blogs() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  // 2026 Production Standard: सिम्युलेटेड एपीआई कॉल (Fetch Simulation)
  useEffect(() => {
    const timer = setTimeout(() => {
      // अगर आपके पास फायरबेस या एपीआई में डेटा है, तो उसे यहाँ सेट करें।
      // अभी हम इसे खाली छोड़ रहे हैं ताकि आपका EmptyState और Skeleton टेस्ट हो सके।
      setBlogs([]); 
      setLoading(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-slate-50 min-h-screen">
      
      {/* 1. Hero Header Banner */}
      <section className="relative bg-gradient-to-br from-blue-950 via-blue-900 to-slate-950 py-20 text-white">
        <div className="absolute inset-0 bg-[url('/images/grid-pattern.png')] opacity-5 pointer-events-none" />
        <Container>
          <div className="max-w-3xl animate-fade-in">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
              SIMS Knowledge Hub
            </span>
            <h1 className="text-4xl sm:text-5xl font-black tracking-tight mt-4">
              Campus Blogs & Articles
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed font-medium">
              Stay updated with the latest technological trends, career guidance, academic insights, and life at SIMS Raipur.
            </p>
          </div>
        </Container>
      </section>

      {/* 2. Main Content Matrix */}
      <section className="py-16">
        <Container>
          <AnimatedSection>
            
            {/* STATE 1: LOADING STATE (Using your SkeletonCard Component) */}
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[...Array(6)].map((_, i) => (
                  <SkeletonCard key={i} hasImage={true} />
                ))}
              </div>
            ) : blogs.length === 0 ? (
              
              /* STATE 2: EMPTY STATE (Using your corrected EmptyState Component) */
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm py-12">
                <EmptyState 
                  title="No Articles Published Yet" 
                  subtitle="Our faculty and students are brewing up insightful tech and management articles. Please check back later!" 
                />
              </div>
            ) : (
              
              /* STATE 3: DATA RENDER STATE */
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {blogs.map((blog) => (
                  <article key={blog.id} className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col group">
                    {/* Blog Image */}
                    <div className="relative overflow-hidden h-48 bg-slate-100">
                      <img 
                        src={blog.image} 
                        alt={blog.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    {/* Blog Body */}
                    <div className="p-6 flex flex-col flex-grow gap-3">
                      {/* Meta Tags */}
                      <div className="flex items-center gap-4 text-xs font-semibold text-slate-400">
                        <span className="flex items-center gap-1">
                          <HiOutlineCalendar className="text-sm text-blue-600" />
                          {blog.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <HiOutlineUser className="text-sm text-blue-600" />
                          {blog.author}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="text-lg font-bold text-slate-800 tracking-tight line-clamp-2 group-hover:text-blue-600 transition-colors">
                        {blog.title}
                      </h3>

                      {/* Excerpt */}
                      <p className="text-sm font-medium text-slate-500 leading-relaxed line-clamp-3">
                        {blog.excerpt}
                      </p>

                      {/* Action Button */}
                      <div className="mt-auto pt-4 border-t border-slate-50 flex items-center text-sm font-bold text-blue-600 group/btn">
                        <span>Read Full Article</span>
                        <HiOutlineArrowRight className="ml-1 text-base group-hover/btn:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}

          </AnimatedSection>
        </Container>
      </section>

    </div>
  );
}