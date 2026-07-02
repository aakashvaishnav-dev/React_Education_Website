import Container from "../../common/Container";
import SectionTitle from "../../common/SectionTitle";
import Button from "../../common/Button";
import AnimatedSection from "../../common/AnimatedSection";

export default function Welcome() {
  return (
    // 2026 Trend: एक बहुत ही लाइट स्लेट से शुरू होकर प्योर वाइट का स्मूथ ग्रेडिएंट
    <section className="relative bg-gradient-to-b from-slate-50 to-white py-20 lg:py-28 overflow-hidden">
      
      {/* सजावटी बैकग्राउंड एम्बिएंट */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-50 rounded-full blur-3xl pointer-events-none" />

      <AnimatedSection>
        <Container>

          {/* Section Title Area */}
          <div className="text-center mb-16">
            <SectionTitle
              title="Welcome to SIMS Raipur"
              subtitle="Shaping Future Leaders and Innovators Through Quality Higher Education."
            />
          </div>

          {/* Main 2-Column Split Layout */}
          <div className="grid gap-12 lg:grid-cols-12 items-center">

            {/* Left Side: Modern Asymmetric Image Frame (Takes 5 columns) */}
            <div className="lg:col-span-5 relative group">
              {/* पीछे एक एस्थेटिक बैकग्राउंड बॉक्स जो इमेज को होल्ड करता है */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-blue-600/10 to-indigo-600/5 rounded-3xl -rotate-2 group-hover:rotate-0 transition-transform duration-500 max-sm:hidden" />
              
              <div className="relative overflow-hidden rounded-2xl shadow-[0_16px_36px_-12px_rgba(15,23,42,0.12)] border border-slate-100">
                <img
                  src="/images/principal.jpg"
                  alt="Principal Desk - SIMS Raipur"
                  className="w-full h-[320px] sm:h-[420px] object-cover transition-transform duration-700 ease-out group-hover:scale-102"
                />
                {/* 2026 UI Feature: इमेज के ऊपर ही एक छोटा ग्लासमोर्फिक डेजिग्नेशन बैज */}
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-white/80 backdrop-blur-md border border-white/40 shadow-sm">
                  <p className="text-xs font-bold text-blue-600 uppercase tracking-wider">From the Principal's Desk</p>
                  <p className="text-sm font-semibold text-slate-800 mt-0.5">Welcome to a New Era of Learning</p>
                </div>
              </div>
            </div>

            {/* Right Side: High-Hierarchy Content Area (Takes 7 columns) */}
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">

              <div>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-tight">
                  Pioneering Excellence in Education
                </h3>
                <p className="mt-4 text-base text-slate-600 leading-relaxed font-medium">
                  SIMS Raipur is profoundly committed to nurturing academic rigor, human values, and transformative research. Our world-class infrastructure and industry-integrated curriculum ensure that every student transitions seamlessly into a global professional career.
                </p>
              </div>

              {/* Core Anchors: Vision & Mission (कन्वर्टेड इन टू मिनी फीचर ब्लॉक्स) */}
              <div className="grid gap-4 sm:grid-cols-2 mt-2">
                
                {/* Vision Box */}
                <div className="p-5 rounded-xl bg-slate-50 border border-slate-100/80 hover:bg-white hover:border-slate-200 transition-all duration-300">
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="p-1.5 rounded-lg bg-blue-50 text-blue-600 font-bold text-sm">👁️</span>
                    <h4 className="text-base font-bold text-slate-800 tracking-tight">Our Vision</h4>
                  </div>
                  <p className="text-sm text-slate-500 leading-normal font-medium">
                    To emerge as a premier global institution recognized for groundbreaking innovation and academic leadership.
                  </p>
                </div>

                {/* Mission Box */}
                <div className="p-5 rounded-xl bg-slate-50 border border-slate-100/80 hover:bg-white hover:border-slate-200 transition-all duration-300">
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="p-1.5 rounded-lg bg-emerald-50 text-emerald-600 font-bold text-sm">🎯</span>
                    <h4 className="text-base font-bold text-slate-800 tracking-tight">Our Mission</h4>
                  </div>
                  <p className="text-sm text-slate-500 leading-normal font-medium">
                    To cultivate modern tech skills, deep ethics, and a robust environment for lifelong learning.
                  </p>
                </div>

              </div>

              {/* Call-To-Action Button Row */}
              <div className="pt-4 max-sm:w-full">
                <Button variant="primary">
                  Read Director's Message
                </Button>
              </div>

            </div>

          </div>

        </Container>
      </AnimatedSection>
    </section>
  );
}