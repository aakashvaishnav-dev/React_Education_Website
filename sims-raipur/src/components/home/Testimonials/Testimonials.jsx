import Container from "../../common/Container";
import SectionTitle from "../../common/SectionTitle";
import AnimatedSection from "../../common/AnimatedSection";

import testimonialData from "../../../data/testimonialData";
import TestimonialCard from "./TestimonialCard";

export default function Testimonials() {
  return (
    // 2026 Trend: एक बहुत ही लाइट और वार्म स्लेट-टू-व्हाइट ग्रेडिएंट
    <section className="relative bg-gradient-to-b from-white via-slate-50 to-white py-20 lg:py-28 overflow-hidden">
      
      {/* Background Watermark Quote Pattern - जो लेआउट को एक प्रीमियम और एस्थेटिक लुक देता है */}
      <div className="absolute top-10 right-10 text-[12rem] font-serif text-slate-200/20 leading-none select-none pointer-events-none max-md:hidden">
        “
      </div>
      <div className="absolute bottom-10 left-10 text-[12rem] font-serif text-slate-200/20 leading-none select-none pointer-events-none max-md:hidden">
        ”
      </div>

      <AnimatedSection>
        <Container>

          {/* Section Title Area */}
          <div className="text-center mb-14 sm:mb-16">
            <SectionTitle
              title="Voices of Success"
              subtitle="Discover firsthand experiences and inspiring journeys from our brilliant students and proud alumni."
            />
          </div>

          {/* Optimized Responsive Grid System */}
          {/* (items-start सुनिश्चित करता है कि अलग-अलग हाइट के कार्ड्स आपस में स्ट्रेच होकर बदसूरत न दिखें) */}
          <div className="grid gap-6 sm:gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 items-start">
            {testimonialData.slice(0, 3).map((item) => (
              <div 
                key={item.id}
                className="transition-all duration-500 transform hover:-translate-y-1.5"
              >
                <TestimonialCard item={item} />
              </div>
            ))}
          </div>

          {/* Bottom Action CTA */}
          <div className="mt-14 text-center">
            <button className="group relative inline-flex items-center justify-center rounded-xl border-2 border-slate-900 bg-transparent px-8 py-3.5 text-sm font-bold text-slate-900 transition-all duration-300 hover:bg-slate-900 hover:text-white cursor-pointer w-full sm:w-auto">
              <span>Read All Success Stories</span>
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