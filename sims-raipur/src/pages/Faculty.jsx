import Container from "../components/common/Container";
import AnimatedSection from "../components/common/AnimatedSection";
import { HiOutlineAcademicCap, HiOutlineEnvelope, HiOutlineBriefcase } from "react-icons/hi2";

export default function Faculty() {
  // 2026 Faculty Directory Data Array
  const facultyMembers = [
    {
      id: 1,
      name: "Dr. Alok Sharma",
      designation: "Head of Department (HOD) - Computer Applications",
      qualification: "Ph.D. in Computer Science, M.Tech (IIT Kharagpur)",
      experience: "14+ Years",
      email: "alok.sharma@simsraipur.edu.in",
      specialization: "Artificial Intelligence & Data Matrices",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400&h=500" // Unsplash placeholder portrait
    },
    {
      id: 2,
      name: "Prof. Priya Mandhan",
      designation: "Assistant Professor - Management Studies",
      qualification: "MBA (Finance), UGC NET Qualified",
      experience: "8+ Years",
      email: "priya.m@simsraipur.edu.in",
      specialization: "Corporate Finance & Strategic Marketing",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400&h=500"
    },
    {
      id: 3,
      name: "Mr. Rajesh Dewangan",
      designation: "Senior Lecturer - Information Technology",
      qualification: "MCA, M.Sc (IT)",
      experience: "10+ Years",
      email: "rajesh.d@simsraipur.edu.in",
      specialization: "Full Stack Web Development & Cyber Security",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400&h=500"
    },
    {
      id: 4,
      name: "Dr. Sneha Mishra",
      designation: "Associate Professor - Data Science",
      qualification: "Ph.D. in Machine Learning, MCA",
      experience: "7+ Years",
      email: "sneha.mishra@simsraipur.edu.in",
      specialization: "Predictive Modeling & Big Data Analytics",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400&h=500"
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen">
      
      {/* 1. Hero Header Banner */}
      <section className="bg-gradient-to-br from-blue-950 via-blue-900 to-slate-950 py-20 text-white relative">
        <div className="absolute inset-0 bg-[url('/images/grid-pattern.png')] opacity-5 pointer-events-none" />
        <Container>
          <div className="max-w-3xl animate-fade-in">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
              Our Mentors
            </span>
            <h1 className="text-4xl sm:text-5xl font-black tracking-tight mt-4">
              Experienced Faculty Desk
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed font-medium">
              Meet our distinguished team of academic scholars, industry veterans, and researchers dedicated to transforming students into global professionals at Raipur.
            </p>
          </div>
        </Container>
      </section>

      {/* 2. Faculty Directory Grid */}
      <section className="py-16 sm:py-24">
        <Container>
          <AnimatedSection>
            
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {facultyMembers.map((member) => (
                <div 
                  key={member.id} 
                  className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col group"
                >
                  
                  {/* Faculty Image Portrait Container */}
                  <div className="relative overflow-hidden h-72 bg-slate-100">
                    <img 
                      src={member.image} 
                      alt={member.name} 
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                      loading="lazy"
                    />
                    {/* Dark gradient overlay on bottom of image */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>

                  {/* Faculty Card Details */}
                  <div className="p-5 flex flex-col flex-grow gap-3.5">
                    
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 tracking-tight leading-snug group-hover:text-blue-600 transition-colors">
                        {member.name}
                      </h3>
                      <p className="text-xs font-bold text-blue-600 uppercase tracking-wide mt-1">
                        {member.designation}
                      </p>
                    </div>

                    <div className="h-px bg-slate-100" />

                    {/* Metadata Specs Stack */}
                    <div className="space-y-2 text-xs font-semibold text-slate-500 flex-grow">
                      
                      <div className="flex items-start gap-2">
                        <HiOutlineAcademicCap className="text-base text-slate-400 shrink-0 mt-0.5" />
                        <span className="leading-normal">{member.qualification}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <HiOutlineBriefcase className="text-base text-slate-400 shrink-0" />
                        <span>Experience: {member.experience}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-slate-400 shrink-0 text-xs">🎯</span>
                        <span className="truncate">Core: {member.specialization}</span>
                      </div>

                    </div>

                    {/* Footer Contact Endpoint */}
                    <div className="pt-3 border-t border-slate-50">
                      <a 
                        href={`mailto:${member.email}`}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-blue-600 transition-colors"
                      >
                        <HiOutlineEnvelope className="text-sm shrink-0" />
                        <span className="truncate">{member.email}</span>
                      </a>
                    </div>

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