import Container from "../../common/Container";
import Button from "../../common/Button";

export default function CTA() {
  return (
    // गहरे, रिच डार्क ब्लू और वायलेट का मॉडर्न कॉम्बिनेशन जो प्रीमियम फील देता है
    <section className="relative py-20 lg:py-28 bg-slate-950 overflow-hidden">
      
      {/* Dynamic Glow Circles - बैकग्राउंड को आर्टिस्टिक और गहरा बनाने के लिए */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-indigo-500/10 rounded-full blur-[80px] pointer-events-none" />

      <Container className="relative z-10">
        
        {/* कार्ड के अंदर का मुख्य बॉक्स - Glassmorphic डिज़ाइन के साथ */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-900/60 via-slate-900/40 to-indigo-950/60 p-8 sm:p-12 lg:p-16 border border-white/10 backdrop-blur-md shadow-2xl text-center max-w-5xl mx-auto">
          
          {/* Decorative Corner Grid lines */}
          <div className="absolute inset-0 opacity-5 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

          {/* 2026 Conversion Trend: Live Urgency/Trust Badge */}
          <span className="inline-flex items-center gap-1.5 py-1 px-3 rounded-full text-xs font-semibold bg-amber-400/10 text-amber-400 border border-amber-400/20 mb-6 tracking-wide animate-pulse">
            Admissions Open for 2026 - 2027 Academic Year
          </span>

          {/* Heading with Fluid Typography */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-none max-w-3xl mx-auto">
            Ready to Shape Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Digital & Professional</span> Future?
          </h2>

          <p className="mt-4 sm:mt-6 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Take the first step toward an industry-backed education. Secure your seat today and unlock global career opportunities.
          </p>

          {/* Buttons: Fully Responsive (Stacked on Mobile, Row on Desktop) */}
          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 max-w-md mx-auto sm:max-w-none">
            
            <Button 
              variant="light" 
              className="rounded-xl px-8 py-4 font-bold bg-white text-slate-950 hover:bg-slate-100 hover:shadow-xl hover:shadow-white/5 transition-all duration-300 transform hover:-translate-y-0.5 justify-center cursor-pointer"
            >
              Apply Online Now
            </Button>

            <Button 
              variant="outline" 
              className="rounded-xl px-8 py-4 font-semibold text-white border-white/20 bg-white/5 hover:bg-white/10 hover:border-white/40 backdrop-blur-sm transition-all duration-300 transform hover:-translate-y-0.5 justify-center cursor-pointer"
            >
              Contact Admission Desk
            </Button>

          </div>

          {/* Divider */}
          <div className="my-8 max-w-xs mx-auto border-t border-white/10" />

          {/* Contact Info: Clickable Links for Mobile Working */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 text-sm text-slate-400 font-medium">
            
            <a 
              href="tel:+919876543210" 
              className="flex items-center gap-2 hover:text-white transition-colors duration-200 group"
            >
              <span className="p-2 rounded-lg bg-white/5 text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-all duration-200">
                📞
              </span>
              +91 98765 43210
            </a>

            <span className="hidden sm:inline text-white/20">|</span>

            <a 
              href="mailto:admission@simscollege.edu" 
              className="flex items-center gap-2 hover:text-white transition-colors duration-200 group"
            >
              <span className="p-2 rounded-lg bg-white/5 text-cyan-400 group-hover:bg-cyan-500 group-hover:text-white transition-all duration-200">
                ✉
              </span>
              admission@simscollege.edu
            </a>

          </div>

        </div>

      </Container>
    </section>
  );
}