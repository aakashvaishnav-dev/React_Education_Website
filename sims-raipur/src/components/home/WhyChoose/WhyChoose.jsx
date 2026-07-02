import Container from "../../common/Container";
import SectionTitle from "../../common/SectionTitle";
import features from "../../../data/featuresData";
import AnimatedSection from "../../common/AnimatedSection";

export default function WhyChoose() {
  return (
    // 2026 Trend: क्लीन लाइट ग्रे से लेकर सॉफ़्ट व्हाइट का सिंक ग्रेडिएंट
    <section className="relative bg-gradient-to-b from-slate-50 via-gray-50 to-white py-20 lg:py-28 overflow-hidden">
      
      {/* एस्थेटिक बैकग्राउंड एलिमेंट्स */}
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-blue-50/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-indigo-50/40 rounded-full blur-3xl pointer-events-none" />

      <AnimatedSection>
        <Container>

          {/* Section Title Area */}
          <div className="text-center mb-16">
            <SectionTitle
              title="Why Choose SIMS?"
              subtitle="Discover the pillars of academic brilliance, state-of-the-art infrastructure, and career acceleration that set us apart."
            />
          </div>

          {/* Features Grid Matrix */}
          <div className="grid gap-6 sm:gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {features.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.id}
                  className="group relative rounded-2xl bg-white p-6 sm:p-8 border border-slate-100 shadow-[0_4px_20px_-4px_rgba(148,163,184,0.06)] transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-[0_24px_48px_-15px_rgba(15,23,42,0.1)] hover:border-slate-200/80 overflow-hidden select-none"
                >
                  
                  {/* Subtle Border Glow Highlight */}
                  <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-blue-500 to-indigo-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

                  {/* Icon Wrapper Layer */}
                  {/* (होवर करने पर आइकॉन क्लीन ब्लू सर्कल और वाइट शेड में तैरता है) */}
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-blue-50 text-blue-900 mb-6 transition-all duration-500 ease-out group-hover:bg-blue-600 group-hover:text-white group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-blue-600/20">
                    <Icon className="text-2xl sm:text-3xl transition-transform duration-500 group-hover:rotate-3" />
                  </div>

                  {/* Feature Title */}
                  <h3 className="text-xl sm:text-2xl font-black text-slate-800 tracking-tight transition-colors duration-300 group-hover:text-blue-600">
                    {item.title}
                  </h3>

                  {/* Feature Description */}
                  <p className="mt-3 text-sm sm:text-base font-medium text-slate-500 leading-relaxed">
                    {item.description}
                  </p>

                </div>
              );
            })}
          </div>

        </Container>
      </AnimatedSection>
    </section>
  );
}