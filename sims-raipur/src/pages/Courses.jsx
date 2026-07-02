import { Link } from "react-router-dom";
import Container from "../components/common/Container";
import AnimatedSection from "../components/common/AnimatedSection";
import { HiOutlineAcademicCap, HiOutlineClock, HiOutlineClipboardDocumentCheck, HiOutlineArrowRight } from "react-icons/hi2";

export default function Courses() {
  // 2026 Structured Matrix: कॉलेज के मुख्य कोर्सेज का डेटा एरे
  const courseList = [
    {
      id: "bca",
      title: "BCA (Bachelor of Computer Applications)",
      duration: "3 Years (6 Semesters)",
      eligibility: "10+2 with Minimum 45% Aggregate",
      description: "Dive into software engineering, web architecture, database matrices, and modern programming language frameworks.",
      color: "from-blue-600 to-indigo-600",
      bgLight: "bg-blue-50/50",
      iconColor: "text-blue-600"
    },
    {
      id: "bscit",
      title: "B.Sc IT (Bachelor of Science in Information Technology)",
      duration: "3 Years (6 Semesters)",
      eligibility: "10+2 (Science/Maths Preferred)",
      description: "Focuses on network security, cloud compute infrastructures, system administration, and data science nodes.",
      color: "from-emerald-600 to-teal-600",
      bgLight: "bg-emerald-50/50",
      iconColor: "text-emerald-600"
    },
    {
      id: "bba",
      title: "BBA (Bachelor of Business Administration)",
      duration: "3 Years (6 Semesters)",
      eligibility: "10+2 from any Stream with 45%",
      description: "Nurturing executive leadership, corporate financing, human resource dynamics, and tactical business marketing.",
      color: "from-amber-500 to-orange-600",
      bgLight: "bg-amber-50/50",
      iconColor: "text-amber-500"
    },
    {
      id: "pgdca",
      title: "PGDCA (Post Graduate Diploma in Computer Applications)",
      duration: "1 Year (2 Semesters)",
      eligibility: "Graduation in any discipline",
      description: "An accelerated professional pathway mastering fundamental computer operations, office automations, and basic coding layouts.",
      color: "from-violet-600 to-purple-600",
      bgLight: "bg-violet-50/50",
      iconColor: "text-violet-600"
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen">
      
      {/* 1. Creative Hero Banner */}
      <section className="bg-gradient-to-br from-blue-950 via-blue-900 to-slate-950 py-20 text-white relative">
        <div className="absolute inset-0 bg-[url('/images/grid-pattern.png')] opacity-5 pointer-events-none" />
        <Container>
          <div className="max-w-3xl animate-fade-in">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
              Academic Roadmap
            </span>
            <h1 className="text-4xl sm:text-5xl font-black tracking-tight mt-4">
              Our Professional Programs
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed font-medium">
              Explore our UGC recognized undergraduate and diploma streams carefully tailored to match the rapidly evolving global technology and corporate workspace.
            </p>
          </div>
        </Container>
      </section>

      {/* 2. Courses Grid Layout */}
      <section className="py-16 sm:py-24">
        <Container>
          <AnimatedSection>
            <div className="grid gap-8 md:grid-cols-2">
              {courseList.map((course) => (
                <div 
                  key={course.id} 
                  className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 sm:p-8 flex flex-col justify-between hover:shadow-md hover:border-slate-200/80 transition-all duration-300 group relative overflow-hidden"
                >
                  {/* Subtle hover accent line at the top of each card */}
                  <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${course.color}`} />
                  
                  <div className="space-y-4">
                    {/* Header: Icon + Title */}
                    <div className="flex gap-4 items-start">
                      <div className={`p-3.5 rounded-xl ${course.bgLight} ${course.iconColor} shrink-0`}>
                        <HiOutlineAcademicCap className="text-2xl" />
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 tracking-tight leading-snug group-hover:text-blue-600 transition-colors duration-200">
                        {course.title}
                      </h3>
                    </div>

                    {/* Description Paragraph */}
                    <p className="text-sm font-medium text-slate-500 leading-relaxed">
                      {course.description}
                    </p>

                    {/* Meta Parameters Block */}
                    <div className="grid gap-2.5 pt-2 sm:grid-cols-2 text-xs font-semibold text-slate-600">
                      <div className="flex items-center gap-2 px-3 py-2 bg-slate-50 rounded-lg border border-slate-100">
                        <HiOutlineClock className="text-sm text-slate-400 shrink-0" />
                        <span>Duration: {course.duration}</span>
                      </div>
                      <div className="flex items-center gap-2 px-3 py-2 bg-slate-50 rounded-lg border border-slate-100">
                        <HiOutlineClipboardDocumentCheck className="text-sm text-slate-400 shrink-0" />
                        <span className="truncate">Criteria: {course.eligibility}</span>
                      </div>
                    </div>
                  </div>

                  {/* Footer Action Anchor */}
                  <div className="mt-8 pt-4 border-t border-slate-50 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                      UGC Approved Degree
                    </span>
                    <Link 
                      to="/admissions" 
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-slate-900 hover:bg-blue-600 rounded-lg transition-all duration-200 shadow-sm"
                    >
                      <span>Apply For This Course</span>
                      <HiOutlineArrowRight className="text-xs group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>

                </div>
              ))}
            </div>
          </AnimatedSection>
        </Container>
      </section>

    </div>
  );
}