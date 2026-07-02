import Container from "../../common/Container";
import statsData from "../../../data/statsData";
import AnimatedSection from "../../common/AnimatedSection";

export default function Stats() {
  return (
    // 2026 Trend: डीप नाइट-ब्लू और नेवी का एक रिच ग्रेडिएंट जो प्रीमियम टेक वाइब देता है
    <section className="relative bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 py-20 lg:py-24 overflow-hidden">
      
      {/* बैकग्राउंड एम्बिएंट लाइट्स (Subtle Ambient Glows) */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      <AnimatedSection>
        <Container>
          
          {/* Responsive Grid System: मोबाइल पर 2x2 मैट्रिक्स और डेस्कटॉप पर 4 कॉलम्स */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8 text-center text-white">

            {statsData.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.id}
                  className="group relative rounded-2xl bg-white/[0.03] backdrop-blur-md p-6 sm:p-8 border border-white/[0.05] shadow-[0_8px_32px_0_rgba(0,0,0,0.2)] transition-all duration-500 ease-out hover:-translate-y-2 hover:bg-white/[0.07] hover:border-white/[0.12] select-none overflow-hidden"
                >
                  {/* कार्ड होवर लाइट फ्लेयर */}
                  <div className="absolute -inset-px bg-gradient-to-br from-white/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl" />

                  {/* Icon Container: होवर पर आइकॉन पल्स/स्केल होगा */}
                  <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-white/[0.04] border border-white/[0.08] mb-4 text-amber-400 transition-all duration-500 group-hover:scale-110 group-hover:text-amber-300 group-hover:bg-amber-400/10 group-hover:border-amber-400/20">
                    <Icon className="text-2xl sm:text-3xl" />
                  </div>

                  {/* Animated/Bold Counter Number */}
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight transition-transform duration-300 group-hover:scale-[1.02]">
                    {item.number}
                  </h2>

                  {/* Clean Subtitle */}
                  <p className="mt-2 text-xs sm:text-sm font-semibold text-slate-400 tracking-wide uppercase">
                    {item.title}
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