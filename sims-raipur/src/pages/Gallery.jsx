import { useState, useMemo } from "react";
// इन कंपोनेंट्स के पाथ को अपने प्रोजेक्ट स्ट्रक्चर के अनुसार चेक कर लें
import Container from "../components/common/Container";
import AnimatedSection from "../components/common/AnimatedSection";
// एरर ठीक करने के लिए Lucide Icons का इस्तेमाल किया गया है
import { Camera, Maximize2 } from "lucide-react";

export default function Gallery() {
  // एक्टिव फ़िल्टर स्टेट (Default: All)
  const [activeFilter, setActiveFilter] = useState("All");

  // फ़िल्टर कैटगरीज़ की लिस्ट
  const categories = ["All", "Campus", "Labs", "Events", "Sports"];

  // गैलरी मीडिया डेटा एरे
  const galleryItems = [
    {
      id: 1,
      category: "Campus",
      title: "Main Academic Block",
      description: "State-of-the-art infrastructure surrounded by lush greenery.",
      image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=600&h=450"
    },
    {
      id: 2,
      category: "Labs",
      title: "Advanced Computer Laboratory",
      description: "High-speed network environments for modern development work.",
      image: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=600&h=450"
    },
    {
      id: 3,
      category: "Events",
      title: "Annual Tech Fest - TechX",
      description: "Where coding matrix meets innovation and creative brainstorming.",
      image: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=600&h=450"
    },
    {
      id: 4,
      category: "Sports",
      title: "Inter-College Cricket Arena",
      description: "Nurturing sportsmanship and rigorous physical endurance.",
      image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&q=80&w=600&h=450"
    },
    {
      id: 5,
      category: "Campus",
      title: "Central Digital Library",
      description: "Over 50,000 reference catalogs and calm e-learning hubs.",
      image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&q=80&w=600&h=450"
    },
    {
      id: 6,
      category: "Labs",
      title: "Electronics & IoT Matrix Lab",
      description: "Hardware micro-controller setups for embedded engineers.",
      image: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&q=80&w=600&h=450"
    },
    {
      id: 7,
      category: "Events",
      title: "Corporate Orientation Desk",
      description: "Industry stalwarts guiding students into executive life.",
      image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&q=80&w=600&h=450"
    },
    {
      id: 8,
      category: "Sports",
      title: "Indoor Sports Gymnasium",
      description: "Table tennis, badminton courts, and holistic physical wellness.",
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=600&h=450"
    }
  ];

  // Performance Optimization के लिए useMemo का उपयोग
  const filteredItems = useMemo(() => {
    return activeFilter === "All" 
      ? galleryItems 
      : galleryItems.filter(item => item.category === activeFilter);
  }, [activeFilter]);

  return (
    <div className="bg-slate-50 min-h-screen">
      
      {/* 1. Visual Hero Header */}
      <section className="bg-gradient-to-br from-blue-950 via-blue-900 to-slate-950 py-16 sm:py-20 text-white relative px-4 sm:px-0">
        <div className="absolute inset-0 bg-[url('/images/grid-pattern.png')] opacity-5 pointer-events-none" />
        <Container>
          <div className="max-w-3xl animate-fade-in">
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
              Life at SIMS
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mt-4">
              Our Campus Memories
            </h1>
            <p className="mt-4 text-sm sm:text-base md:text-lg text-slate-300 leading-relaxed font-medium">
              Take a visual tour through our dynamic university infrastructure, high-fidelity laboratories, academic celebrations, and sporting milestones.
            </p>
          </div>
        </Container>
      </section>

      {/* 2. Interactive Navigation Filters Zone */}
      <section className="pt-8 sm:pt-12 pb-4 px-4 sm:px-0">
        <Container>
          {/* मोबाइल डिवाइसेस पर बटन्स हॉरिजॉन्टल स्क्रॉल होंगे ताकि यूआई खराब न हो */}
          <div className="flex overflow-x-auto sm:flex-wrap items-center justify-start sm:justify-center gap-2 sm:gap-3 pb-3 sm:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-bold tracking-wide border cursor-pointer whitespace-nowrap transition-all duration-200 ${
                  activeFilter === cat
                    ? "bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-600/10"
                    : "bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:bg-slate-100"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </Container>
      </section>

      {/* 3. Media Grid Layout */}
      <section className="py-8 sm:py-12 px-4 sm:px-0">
        <Container>
          <AnimatedSection>
            
            {/* Responsive Grid System: मोबाइल पर 1, टैबलेट पर 2, स्माल लैपटॉप पर 3 और डेस्कटॉप पर 4 कॉलम */}
            <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 group flex flex-col"
                >
                  {/* Photo Node */}
                  <div className="relative overflow-hidden aspect-[4/3] bg-slate-100">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    
                    {/* Hover Floating Action Asset */}
                    <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="p-3 bg-white/20 backdrop-blur-md rounded-xl text-white border border-white/20 transform scale-90 group-hover:scale-100 transition-transform duration-300">
                        <Maximize2 className="text-xl" />
                      </div>
                    </div>

                    {/* Category Label Capsule */}
                    <span className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-md text-white text-[9px] sm:text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-md border border-white/10">
                      {item.category}
                    </span>
                  </div>

                  {/* Context Descriptions */}
                  <div className="p-4 sm:p-5 flex flex-col flex-grow gap-1.5">
                    <h4 className="font-bold text-slate-800 tracking-tight text-sm sm:text-base leading-snug group-hover:text-blue-600 transition-colors duration-200">
                      {item.title}
                    </h4>
                    <p className="text-xs font-medium text-slate-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Empty Fallback State */}
            {filteredItems.length === 0 && (
              <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-slate-200">
                <Camera className="text-4xl text-slate-300 mx-auto" />
                <p className="mt-3 text-sm font-semibold text-slate-500">No images available in this category.</p>
              </div>
            )}

          </AnimatedSection>
        </Container>
      </section>

    </div>
  );
}