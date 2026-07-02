import Container from "../components/common/Container";
import AnimatedSection from "../components/common/AnimatedSection";

export default function About() {
  return (
    <div className="bg-white min-h-screen">
      
      {/* 1. Page Header (Premium Banner Style) */}
      <section className="relative bg-gradient-to-br from-blue-950 via-blue-900 to-slate-950 py-20 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/campus-pattern.png')] opacity-10 pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <Container>
          <div className="max-w-3xl animate-fade-in">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
              Know Our Legacy
            </span>
            <h1 className="text-4xl sm:text-5xl font-black tracking-tight mt-4 text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-200">
              About SIMS Raipur
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed font-medium">
              Discover our journey of academic brilliance, cutting-edge innovation, and holistic development that shapes the leaders of tomorrow.
            </p>
          </div>
        </Container>
      </section>

      {/* 2. Core Vision & Philosophy Grid */}
      <section className="py-16 sm:py-24 bg-slate-50">
        <AnimatedSection>
          <Container>
            <div className="grid gap-12 lg:grid-cols-2 items-center">
              
              {/* Left Side: Editorial Content */}
              <div className="space-y-6">
                <div className="space-y-2">
                  <h2 className="text-3xl font-black text-slate-900 tracking-tight sm:text-4xl">
                    Shaping Minds, Transforming Futures
                  </h2>
                  <div className="h-1 w-20 bg-blue-600 rounded" />
                </div>
                
                <p className="text-base text-slate-600 leading-relaxed font-medium">
                  Established with a vision to deliver world-class higher education, Shriram Institute of Management and Studies (SIMS), Raipur has grown into a premier hub for Management, Computer Applications, and Technical studies in Chhattisgarh.
                </p>
                <p className="text-base text-slate-600 leading-relaxed font-medium">
                  We believe in an industry-first approach, combining rigorous theoretical learning with extensive hands-on lab training, workshops, and placement simulation camps to ensure every student is corporate-ready from Day One.
                </p>
              </div>

              {/* Right Side: Graphic Stat Grid (Visual Weight) */}
              <div className="grid grid-cols-2 gap-4 sm:gap-6">
                <div className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm text-center">
                  <span className="block text-3xl sm:text-4xl font-black text-blue-600">15+</span>
                  <span className="block text-xs sm:text-sm font-bold text-slate-400 uppercase tracking-wider mt-1">Years of Legacy</span>
                </div>
                <div className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm text-center">
                  <span className="block text-3xl sm:text-4xl font-black text-emerald-600">5000+</span>
                  <span className="block text-xs sm:text-sm font-bold text-slate-400 uppercase tracking-wider mt-1">Proud Alumni</span>
                </div>
                <div className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm text-center">
                  <span className="block text-3xl sm:text-4xl font-black text-amber-500">25+</span>
                  <span className="block text-xs sm:text-sm font-bold text-slate-400 uppercase tracking-wider mt-1">Corporate Partners</span>
                </div>
                <div className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm text-center">
                  <span className="block text-3xl sm:text-4xl font-black text-indigo-600">100%</span>
                  <span className="block text-xs sm:text-sm font-bold text-slate-400 uppercase tracking-wider mt-1">Placement Support</span>
                </div>
              </div>

            </div>
          </Container>
        </AnimatedSection>
      </section>

      {/* 3. Chairman / Director Message Section */}
      <section className="py-16 sm:py-24 bg-white">
        <AnimatedSection>
          <Container>
            <div className="grid gap-12 lg:grid-cols-12 items-center">
              
              {/* Profile Image Frame (Takes 4 columns) */}
              <div className="lg:col-span-4 relative group max-w-sm mx-auto w-full">
                <div className="absolute -inset-3 bg-gradient-to-tr from-amber-500 to-orange-500 rounded-3xl opacity-10 group-hover:rotate-2 transition-transform duration-500" />
                <div className="relative overflow-hidden rounded-2xl shadow-md border border-slate-100">
                  <img
                    src="/images/chairman.jpg" // सुनिश्चित करें कि यह इमेज आपके public/images फोल्डर में हो
                    alt="Chairman - SIMS Raipur"
                    className="w-full h-[360px] object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-950 via-slate-900/80 to-transparent p-5 text-white">
                    <h4 className="text-lg font-bold">Dr. Shriram Verma</h4>
                    <p className="text-xs text-amber-400 font-semibold mt-0.5">Founder & Chairman</p>
                  </div>
                </div>
              </div>

              {/* Message Content Area (Takes 8 columns) */}
              <div className="lg:col-span-8 space-y-4">
                <span className="text-3xl font-serif text-slate-300 block leading-none">“</span>
                <h3 className="text-2xl font-black text-slate-800 tracking-tight">
                  Leadership is the Capacity to Translate Vision into Reality
                </h3>
                <p className="text-base text-slate-600 leading-relaxed font-medium italic">
                  "At SIMS Raipur, our mission goes beyond academic degrees. We are dedicated to polishing the intrinsic talents of our students, equipping them with deep analytical thinking and ethical values. The world is changing rapidly with AI and modern tech; our curriculum ensures our students are never left behind."
                </p>
                <div className="pt-2">
                  <p className="text-sm font-bold text-slate-800">— Best Wishes,</p>
                  <p className="text-xs font-semibold text-slate-400 mt-0.5">The Chairman's Desk, SIMS Institutions</p>
                </div>
              </div>

            </div>
          </Container>
        </AnimatedSection>
      </section>

    </div>
  );
}