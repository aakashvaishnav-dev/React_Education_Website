import Container from "../../common/Container";
import SectionTitle from "../../common/SectionTitle";
import AnimatedSection from "../../common/AnimatedSection";

import noticeData from "../../../data/noticeData";
import NoticeCard from "./NoticeCard";

export default function Notice() {
  return (
    // हल्का ग्रे और स्लेट मिक्स बैकग्राउंड जो टेक्स्ट को हाई-कंट्रास्ट रीडेबिलिटी देता है
    <section className="relative bg-gradient-to-b from-indigo-50/20 via-white to-slate-50 py-20 lg:py-28 overflow-hidden">
      
      {/* बैकग्राउंड एस्थेटिक्स */}
      <div className="absolute top-1/2 right-0 w-72 h-72 bg-blue-50/50 rounded-full blur-3xl pointer-events-none" />

      <AnimatedSection>
        <Container>

          {/* Section Title Area */}
          <div className="text-center mb-14 sm:mb-16">
            <SectionTitle
              title="Academic Notice Board"
              subtitle="Stay informed with official announcements, exam schedules, and important institutional updates."
            />
          </div>

          {/* Notice Feed Container */}
          {/* 2026 UX Trend: एक सटल लेफ्ट बॉर्डर जो टाइमलाइन इफ़ेक्ट देता है (मोबाइल और डेस्कटॉप दोनों पर) */}
          <div className="relative max-w-4xl mx-auto md:border-l-2 md:border-slate-100 md:pl-8 space-y-4 md:space-y-6">
            {noticeData.length > 0 ? (
              noticeData.slice(0, 4).map((item) => (
                <NoticeCard key={item.id} item={item} />
              ))
            ) : (
              <div className="text-center py-12 text-slate-400 text-sm">
                No active announcements at the moment.
              </div>
            )}
          </div>

          {/* Bottom Call-To-Action Button */}
          <div className="mt-14 text-center">
            <button className="group relative inline-flex items-center justify-center rounded-xl bg-slate-900 px-8 py-4 text-sm font-semibold text-white shadow-md shadow-slate-900/10 transition-all duration-300 hover:bg-slate-800 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-slate-900/20 active:translate-y-0 cursor-pointer w-full sm:w-auto">
              <span>View All Announcements</span>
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