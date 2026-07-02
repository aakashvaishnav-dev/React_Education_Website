import { useState } from "react";
import Container from "../../common/Container";
import SectionTitle from "../../common/SectionTitle";
import AnimatedSection from "../../common/AnimatedSection";

import galleryData from "../../../data/galleryData";
import GalleryItem from "./GalleryItem";

export default function Gallery() {
  const [activeTab, setActiveTab] = useState("All");

  // मान लेते हैं कि आपके galleryData में 'category' फील्ड होगी (जैसे: "Campus", "Events", "Labs")
  const categories = ["All", ...new Set(galleryData.map(item => item.category || "General"))];

  // फ़िल्टर किया हुआ डेटा
  const filteredGallery = activeTab === "All" 
    ? galleryData 
    : galleryData.filter(item => (item.category || "General") === activeTab);

  return (
    <section className="relative bg-white py-20 lg:py-28 overflow-hidden">
      
      {/* Decorative Grid Lines to give a structured tech-institute vibe */}
      <div className="absolute inset-0 opacity-[0.02] bg-[radial-gradient(#0f172a_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

      <AnimatedSection>
        <Container>

          {/* Section Title Area */}
          <div className="text-center mb-12">
            <SectionTitle
              title="Campus Life Gallery"
              subtitle="Glimpses of vibrant campus moments, state-of-the-art infrastructure, and academic celebrations."
            />
          </div>

          {/* 2026 Interactive Feature: Category Selector Tabs */}
          {categories.length > 1 && (
            <div className="flex items-center justify-start md:justify-center gap-2 overflow-x-auto pb-3 mb-10 no-scrollbar snap-x">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveTab(cat)}
                  className={`snap-center shrink-0 px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer ${
                    activeTab === cat
                      ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
                      : "bg-slate-50 text-slate-600 border border-slate-200/60 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}

          {/* Modern Bento-Inspired Grid Layout */}
          {/* (index के हिसाब से कुछ कार्ड्स को बड़ा-छोटा स्पेस मिलेगा ताकि लेआउट डायनेमिक दिखे) */}
          <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 md:auto-rows-[220px]">
            {filteredGallery.slice(0, 6).map((item, index) => {
              // Bento Layout Logic: 1st और 5th आइटम को थोड़ा बड़ा स्पेस देंगे
              const isLarge = index === 0 || index === 4;
              
              return (
                <div 
                  key={item.id} 
                  className={`transition-all duration-500 transform hover:-translate-y-1 ${
                    isLarge ? "md:col-span-2 md:row-span-2" : "md:col-span-1 md:row-span-1"
                  }`}
                >
                  <GalleryItem item={item} isLarge={isLarge} />
                </div>
              );
            })}
          </div>

          {/* Bottom Action CTA */}
          <div className="mt-14 text-center">
            <button className="group relative inline-flex items-center justify-center rounded-xl border-2 border-slate-900 bg-transparent px-8 py-3.5 text-sm font-bold text-slate-900 transition-all duration-300 hover:bg-slate-900 hover:text-white cursor-pointer">
              <span>View Full Gallery</span>
              <svg className="ml-2 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>

        </Container>
      </AnimatedSection>
    </section>
  );
}