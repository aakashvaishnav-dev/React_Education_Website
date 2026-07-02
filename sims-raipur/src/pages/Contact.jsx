import { useState } from "react";
import Container from "../components/common/Container";
import AnimatedSection from "../components/common/AnimatedSection";
// 🛠️ एरर फिक्स: आइकन्स को उनके सही लाइब्रेरी पाथ से इम्पोर्ट किया गया है
import { HiOutlinePhone, HiOutlineEnvelope, HiOutlineMapPin } from "react-icons/hi2"; 
import { FaPaperPlane } from "react-icons/fa6"; 

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "Admission Inquiry",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate Firebase or Backend API post
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus("success");
      setFormData({ name: "", email: "", phone: "", subject: "Admission Inquiry", message: "" });
    }, 1500);
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      
      {/* 1. Header Banner Zone */}
      <section className="bg-gradient-to-br from-blue-950 via-blue-900 to-slate-950 py-20 text-white">
        <Container>
          <div className="max-w-3xl animate-fade-in">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
              Connect With Us
            </span>
            <h1 className="text-4xl sm:text-5xl font-black tracking-tight mt-4">
              Contact Support Desk
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed font-medium">
              Have questions about admissions, courses, or campus life? Reach out to our helpdesk, and our executive team will guide you.
            </p>
          </div>
        </Container>
      </section>

      {/* 2. Form & Info Matrix Grid */}
      <section className="py-16">
        <Container>
          <AnimatedSection>
            <div className="grid gap-12 lg:grid-cols-12 items-start">
              
              {/* Left Column: Contact Cards Details (Takes 5 columns) */}
              <div className="lg:col-span-5 space-y-6">
                <div className="space-y-2">
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                    Campus Directory
                  </h2>
                  <p className="text-sm font-medium text-slate-400">
                    Direct touchpoints for quick assistance.
                  </p>
                  <div className="h-1 w-12 bg-blue-600 rounded" />
                </div>

                {/* Info Card 1: Location */}
                <div className="p-5 bg-white border border-slate-100 rounded-2xl shadow-sm flex gap-4 items-start">
                  <div className="p-3 bg-blue-50 text-blue-600 rounded-xl shrink-0">
                    <HiOutlineMapPin className="text-xl" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">Campus Address</h4>
                    <p className="text-sm font-medium text-slate-500 mt-1 leading-relaxed">
                      Near Shankar Nagar, Raipur,<br />Chhattisgarh, India — 492001
                    </p>
                  </div>
                </div>

                {/* Info Card 2: Phone */}
                <div className="p-5 bg-white border border-slate-100 rounded-2xl shadow-sm flex gap-4 items-start">
                  <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl shrink-0">
                    <HiOutlinePhone className="text-xl" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">Admission Hotline</h4>
                    <p className="text-sm font-medium text-slate-500 mt-1">
                      <a href="tel:+919876543210" className="hover:text-blue-600 transition-colors">+91 98765 43210</a>
                    </p>
                    <p className="text-xs text-slate-400 font-medium mt-0.5">Mon to Sat — 9:00 AM to 5:00 PM</p>
                  </div>
                </div>

                {/* Info Card 3: Mail */}
                <div className="p-5 bg-white border border-slate-100 rounded-2xl shadow-sm flex gap-4 items-start">
                  <div className="p-3 bg-amber-50 text-amber-500 rounded-xl shrink-0">
                    <HiOutlineEnvelope className="text-xl" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">Electronic Mail</h4>
                    <p className="text-sm font-medium text-slate-500 mt-1">
                      <a href="mailto:info@simsraipur.edu.in" className="hover:text-blue-600 transition-colors">info@simsraipur.edu.in</a>
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Column: Interactive Inquiry Form (Takes 7 columns) */}
              <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-2xl border border-slate-100 shadow-sm">
                <h3 className="text-xl font-bold text-slate-900 tracking-tight mb-6">
                  Send a Digital Message
                </h3>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Full Name</label>
                      <input type="text" name="name" required value={formData.name} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600 text-sm font-medium transition-colors" placeholder="John Doe" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Phone Number</label>
                      <input type="tel" name="phone" required value={formData.phone} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600 text-sm font-medium transition-colors" placeholder="+91 XXXXX XXXXX" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Email Address</label>
                    <input type="email" name="email" required value={formData.email} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600 text-sm font-medium transition-colors" placeholder="john@example.com" />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Inquiry Type</label>
                    <select name="subject" value={formData.subject} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600 text-sm font-medium bg-white transition-colors">
                      <option value="Admission Inquiry">Admission Inquiry</option>
                      <option value="Academic Support">Academic Support / Verification</option>
                      <option value="Grievance Cell">Grievance Cell</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Your Message</label>
                    <textarea name="message" rows="4" required value={formData.message} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-600 text-sm font-medium transition-colors resize-none" placeholder="Type your detailed dynamic message here..."></textarea>
                  </div>

                  <button type="submit" disabled={isSubmitting} className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 disabled:bg-slate-300 transition-all shadow-md shadow-blue-600/10 cursor-pointer">
                    {isSubmitting ? (
                      <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    ) : (
                      <>
                        <span>Submit Inquiry</span>
                        {/* 🛠️ आइकॉन फिक्स */}
                        <FaPaperPlane className="text-xs" />
                      </>
                    )}
                  </button>

                  {/* Status Banner Dynamic */}
                  {submitStatus === "success" && (
                    <div className="p-4 bg-emerald-50 border-l-4 border-emerald-500 text-emerald-800 text-sm font-medium rounded-r-xl animate-fade-in">
                      🎉 Thank you! Your academic inquiry form has been dispatched successfully. We will get back to you within 24 business hours.
                    </div>
                  )}
                </form>
              </div>

            </div>
          </AnimatedSection>
        </Container>
      </section>

    </div>
  );
}