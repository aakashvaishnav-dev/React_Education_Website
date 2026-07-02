import { useState } from "react";
import { GraduationCap, CheckCircle2, FileSpreadsheet, ArrowRight, PhoneCall, HelpCircle } from "lucide-react";

export default function Admissions() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", course: "" });

  const steps = [
    { id: "01", title: "Fill Application", desc: "Submit your online registration form with precise details via our ERP matrix." },
    { id: "02", title: "Document Check", desc: "Our verification deck evaluates your high-school records and merit scores." },
    { id: "03", title: "Seat Allocation", desc: "Based on counseling metrics, seats are locked in the respective programs." },
    { id: "04", title: "Fee Clearance", desc: "Complete the initial semester fee transaction to confirm your academic roll." }
  ];

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-slate-50 min-h-screen font-sans">
      
      {/* 1. Hero Header */}
      <section className="bg-gradient-to-br from-blue-950 via-blue-900 to-slate-950 py-16 sm:py-20 text-white relative px-4">
        <div className="max-w-5xl mx-auto text-center">
          <span className="inline-block text-[10px] sm:text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
            Admissions 2026-27
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mt-4">
            Shape Your Academic Future
          </h1>
          <p className="mt-4 text-sm sm:text-base md:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed font-medium">
            Join a vibrant community focused on technical expertise, innovative loops, and global placement milestones. Admissions are currently unlocked.
          </p>
        </div>
      </section>

      {/* 2. Split Layout Zone: Steps vs Inquiry Form */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Side: Steps (2 Columns on large screens) */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-800 tracking-tight flex items-center gap-2">
                <GraduationCap className="text-blue-600 w-6 h-6" /> Enrollment Matrix
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 font-medium mt-1">
                Follow our streamlined four-stage procedure to reserve your seat.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {steps.map((step) => (
                <div key={step.id} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between group hover:border-blue-100 transition-colors duration-200">
                  <div>
                    <span className="text-2xl font-black text-slate-200 group-hover:text-blue-100 transition-colors duration-200">{step.id}</span>
                    <h3 className="font-bold text-slate-800 text-base tracking-tight mt-1">{step.title}</h3>
                    <p className="text-xs text-slate-500 font-medium leading-relaxed mt-1.5">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Eligibility Alert */}
            <div className="bg-amber-500/5 border border-amber-500/20 rounded-2xl p-4 flex gap-3 items-start">
              <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-amber-800">General Eligibility Criteria</h4>
                <p className="text-[11px] sm:text-xs text-amber-600/90 font-medium mt-0.5">
                  Candidates must have cleared 10+2 or equivalent with an aggregate of 50% marks (Mathematics/Science matrix required for core engineering bundles).
                </p>
              </div>
            </div>
          </div>

          {/* Right Side: Instant Inquiry Card */}
          <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-100 shadow-md h-fit lg:sticky lg:top-6">
            <h3 className="font-bold text-slate-800 text-lg tracking-tight flex items-center gap-2">
              <FileSpreadsheet className="text-blue-600 w-5 h-5" /> Admission Query
            </h3>
            <p className="text-xs text-slate-400 font-medium mt-1">
              Drop your metrics below and our counselors will get in touch.
            </p>

            <form className="mt-5 space-y-3.5" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">Full Name</label>
                <input type="text" name="name" value={formData.name} onChange={handleInputChange} placeholder="John Doe" className="w-full text-xs sm:text-sm px-3 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500 font-medium text-slate-700 placeholder-slate-300" />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">Email Address</label>
                <input type="email" name="email" value={formData.email} onChange={handleInputChange} placeholder="john@example.com" className="w-full text-xs sm:text-sm px-3 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500 font-medium text-slate-700 placeholder-slate-300" />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">Phone Number</label>
                <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} placeholder="+91 XXXXX XXXXX" className="w-full text-xs sm:text-sm px-3 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500 font-medium text-slate-700 placeholder-slate-300" />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">Target Course</label>
                <select name="course" value={formData.course} onChange={handleInputChange} className="w-full text-xs sm:text-sm px-3 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500 font-medium text-slate-600 bg-white">
                  <option value="">Select a program</option>
                  <option value="btech">B.Tech (Computer Science)</option>
                  <option value="bca">BCA (Data Matrix)</option>
                  <option value="mca">MCA (Cloud Architecture)</option>
                </select>
              </div>

              <button className="w-full mt-2 inline-flex items-center justify-center gap-2 px-5 py-3 text-xs sm:text-sm font-bold rounded-xl text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-600/10 transition-all duration-200 cursor-pointer">
                Submit Inquiry <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="mt-5 pt-4 border-t border-slate-50 flex items-center gap-3 text-slate-400">
              <PhoneCall className="w-4 h-4 text-blue-600 shrink-0" />
              <div className="text-[11px] sm:text-xs font-semibold">
                Helpline: <span className="text-slate-700">+91 771XX XXXXX</span>
              </div>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}