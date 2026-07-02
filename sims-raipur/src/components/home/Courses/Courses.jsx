import { useEffect, useState } from "react";
import { getCourses } from "../../../services/publicService";
import Container from "../../common/Container";
import SectionTitle from "../../common/SectionTitle";
import CourseCard from "./CourseCard";
import coursesData from "../../../data/coursesData";
import AnimatedSection from "../../common/AnimatedSection";

export default function Courses() {
  // 2026 UX Trend: कोर्सेस को कैटेगरी के हिसाब से फ़िल्टर करने के लिए स्टेट
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");

  // मान लेते हैं कि आपके coursesData में 'category' नाम की फील्ड होगी (e.g., "Tech", "Business", "Design")
  // अगर नहीं है, तो सभी यूनीक कैटेगरीज निकालने का तरीका:
  const categories = [
    "All",
    ...new Set(courses.map((course) => course.category || "General")),
  ];

  const filteredCourses =
    activeCategory === "All"
      ? courses
      : courses.filter(
        (course) => (course.category || "General") === activeCategory
      );

  useEffect(() => {
    const loadCourses = async () => {
      try {
        const data = await getCourses();
        setCourses(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadCourses();
  }, []);
  if (loading) {
    return (
      <section className="py-20">
        <Container>
          <div className="text-center text-gray-500">
            Loading courses...
          </div>
        </Container>
      </section>
    );
  }

  return (
    // सॉफ्ट मॉडर्न बैकग्राउंड विथ सटल ग्रेडिएंट ब्लर
    <section className="relative py-20 lg:py-28 bg-gradient-to-b from-slate-50 via-white to-slate-50/80 overflow-hidden">

      {/* सजावटी बैकग्राउंड एलिमेंट्स - जो वेबसाइट को प्रीमियम फील देते हैं */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-50/60 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-50/40 rounded-full blur-3xl pointer-events-none" />

      <AnimatedSection>
        <Container>

          {/* Section Title Area */}
          <div className="text-center mb-12 sm:mb-16">
            <SectionTitle
              title="Featured Programs"
              subtitle="Explore our industry-driven, cutting-edge academic programs designed for tomorrow's leaders."
            />
          </div>

          {/* 2026 Interactive Feature: Smooth Horizontal Filter Bar */}
          {categories.length > 1 && (
            <div className="flex items-center justify-start md:justify-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar snap-x [-webkit-overflow-scrolling:touch]">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`snap-center shrink-0 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 cursor-pointer ${activeCategory === category
                    ? "bg-slate-900 text-white shadow-lg shadow-slate-900/10 scale-102"
                    : "bg-white text-slate-600 border border-slate-200/80 hover:border-slate-300 hover:text-slate-900"
                    }`}
                >
                  {category}
                </button>
              ))}
            </div>
          )}

          {/* Dynamic Responsive Grid Layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-8 auto-rows-stretch">
            {filteredCourses.length > 0 ? (
              filteredCourses.map((course) => (
                // हर कार्ड पर एक हल्का ट्रांजिशन एनिमेसन
                <div
                  key={course.id}
                  className="transition-all duration-500 transform hover:-translate-y-1"
                >
                  <CourseCard course={course} />
                </div>
              ))
            ) : (
              <div className="col-span-full text-center py-12 text-slate-400 text-sm">
                No courses found in this category.
              </div>
            )}
          </div>

          {/* Modern Bottom CTA: 2026 में सिर्फ ग्रिड नहीं छोड़ते, नीचे एक एक्शन बटन भी देते हैं */}
          <div className="mt-16 text-center">
            <button className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border-2 border-slate-900 bg-transparent text-slate-900 font-semibold text-sm transition-all duration-300 hover:bg-slate-900 hover:text-white cursor-pointer group">
              View All 50+ Courses
              <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

        </Container>
      </AnimatedSection>
    </section>
  );
}