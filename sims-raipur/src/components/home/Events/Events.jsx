import Container from "../../common/Container";
import SectionTitle from "../../common/SectionTitle";
import AnimatedSection from "../../common/AnimatedSection";

import eventData from "../../../data/eventData";
import EventCard from "./EventCard";

export default function Events() {
  return (
    // सॉफ्ट, क्लीन और मॉडर्न लाइट बैकग्राउंड ग्रेडिएंट विथ ब्रीदिंग स्पेस
    <section className="relative bg-gradient-to-b from-slate-50 via-white to-indigo-50/30 py-20 lg:py-28 overflow-hidden">
      
      {/* सटल डिज़ाइनर ग्लो ब्लर - जो सेक्शन को एस्थेटिक बनाता है */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-indigo-100/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-slate-100/50 rounded-full blur-[100px] pointer-events-none" />

      <AnimatedSection>
        <Container>

          {/* Section Title with proper responsive bottom spacing */}
          <div className="text-center mb-12 sm:mb-16">
            <SectionTitle
              title="Upcoming Events"
              subtitle="Don't miss out! Join our immersive workshops, high-octane hackathons, and vibrant campus activities designed to expand your horizons."
            />
          </div>

          {/* Responsive Grid System: 1 Column on Mobile, 2 on Tablet, 3 on Desktop */}
          <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3 auto-rows-stretch">
            {eventData.map((item) => (
              // कार्ड्स पर स्मूथ होवर और स्केल एनिमेशन
              <div 
                key={item.id}
                className="transition-all duration-500 transform hover:-translate-y-1.5"
              >
                <EventCard item={item} />
              </div>
            ))}
          </div>

          {/* Modern Bottom CTA Button Group */}
          <div className="mt-12 sm:mt-16 text-center">
            <button className="group relative inline-flex items-center justify-center rounded-xl bg-slate-900 px-8 py-4 text-sm font-semibold text-white shadow-md shadow-slate-900/10 transition-all duration-300 hover:bg-slate-800 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-slate-900/20 active:translate-y-0 cursor-pointer w-full sm:w-auto">
              <span>View All Events</span>
              {/* 2026 Icon Trend: एरो जो होवर करने पर आगे की तरफ स्लाइड होता है */}
              <svg 
                className="ml-2 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>

        </Container>
      </AnimatedSection>
    </section>
  );
}