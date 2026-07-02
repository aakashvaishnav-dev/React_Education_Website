import { lazy, Suspense } from "react";

// ऊपर के मुख्य कंपोनेंट्स को वैसे ही रहने दें (ताकि तुरंत लोड हों)
import Hero from "../components/home/Hero";
import Welcome from "../components/home/Welcome/Welcome";
import Stats from "../components/home/Stats/Stats";

// नीचे के कंपोनेंट्स को Lazy Load करें (जब ज़रूरत होगी तब लोड होंगे)
const WhyChoose = lazy(() => import("../components/home/WhyChoose/WhyChoose"));
const CoursesSection = lazy(() => import("../components/home/Courses/Courses"));
const Placement = lazy(() => import("../components/home/Placement/Placement"));
const Notice = lazy(() => import("../components/home/Notice/Notice"));
const Events = lazy(() => import("../components/home/Events/Events"));
const Gallery = lazy(() => import("../components/home/Gallery/Gallery"));
const Testimonials = lazy(() => import("../components/home/Testimonials/Testimonials"));
const CTA = lazy(() => import("../components/home/CTA/CTA"));
const Footer = lazy(() => import("../components/layout/Footer/Footer"));

export default function Home() {
  return (
    <>
      <Hero />
      <Welcome />
      <Stats />
      
      {/* Suspense एक लोडिंग फ़ॉलबैक देता है जब तक नीचे के कंपोनेंट लोड हो रहे हों */}
      <Suspense fallback={<div className="text-center py-10 text-slate-500">Loading Sections...</div>}>
        <WhyChoose />
        <CoursesSection />
        <Placement />
        <Notice />
        <Events />
        <Gallery />
        <Testimonials />
        <CTA />
        <Footer />
      </Suspense>
    </>
  );
}