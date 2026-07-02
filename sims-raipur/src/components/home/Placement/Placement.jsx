import Container from "../../common/Container";
import SectionTitle from "../../common/SectionTitle";
import Button from "../../common/Button";
import AnimatedSection from "../../common/AnimatedSection";

import placementData from "../../../data/placementData";
import PlacementCard from "./PlacementCard";

export default function Placement() {
  return (
    // 2026 Trend: क्लीन लाइट ग्रे से लेकर सॉफ्ट ब्लू-ग्रे का ग्रेडिएंट लेआउट
    <section className="relative bg-gradient-to-b from-slate-50 via-slate-100 to-white py-20 lg:py-28 overflow-hidden">
      
      {/* एस्थेटिक बैकग्राउंड एलिमेंट्स */}
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#0284c7_1px,transparent_1px),linear-gradient(to_bottom,#0284c7_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-sky-100/40 rounded-full blur-3xl pointer-events-none" />

      <AnimatedSection>
        <Container>

          {/* Section Title Area */}
          <div className="text-center mb-14">
            <SectionTitle
              title="Placement & Training"
              subtitle="Empowering future leaders and building successful global careers through strong industry partnerships."
            />
          </div>

          {/* 2026 Feature: Quick Impact Stats Board */}
          {/* (यह नंबर्स पहली नज़र में ही क्रेडिबिलिटी और ट्रस्ट बिल्ड करते हैं) */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mb-16 p-6 rounded-2xl bg-white border border-slate-200/50 shadow-[0_8px_30px_rgb(0,0,0,0.02)]">
            <div className="text-center p-2 border-r border-slate-100 max-md:even:border-r-0">
              <p className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">94%</p>
              <p className="text-xs font-semibold text-slate-500 mt-0.5 uppercase tracking-wider">Placement Rate</p>
            </div>
            <div className="text-center p-2 md:border-r border-slate-100 max-md:border-r-0">
              <p className="text-2xl sm:text-3xl font-black text-blue-600 tracking-tight">42 LPA</p>
              <p className="text-xs font-semibold text-slate-500 mt-0.5 uppercase tracking-wider">Highest Package</p>
            </div>
            <div className="text-center p-2 border-r border-slate-100 max-md:even:border-r-0">
              <p className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">8.5 LPA</p>
              <p className="text-xs font-semibold text-slate-500 mt-0.5 uppercase tracking-wider">Average Package</p>
            </div>
            <div className="text-center p-2">
              <p className="text-2xl sm:text-3xl font-black text-blue-600 tracking-tight">150+</p>
              <p className="text-xs font-semibold text-slate-500 mt-0.5 uppercase tracking-wider">Hiring Partners</p>
            </div>
          </div>

          {/* Placement Cards Grid */}
          {/* (स्मूथ रिस्पॉन्सिवनेस के लिए मोबाइल पर 1, छोटे टैबलेट पर 2 और डेस्कटॉप पर 4 कॉलम्स) */}
          <div className="grid gap-6 sm:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {placementData.slice(0, 4).map((item) => (
              <PlacementCard
                key={item.id}
                item={item}
              />
            ))}
          </div>

          {/* Bottom Action CTA Button */}
          <div className="mt-14 text-center">
            <Button variant="primary">
              View Complete Placement Report
            </Button>
          </div>

        </Container>
      </AnimatedSection>
    </section>
  );
}