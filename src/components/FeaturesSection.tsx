import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import featImg from "@/assets/features.jpg";

gsap.registerPlugin(ScrollTrigger);

const features = [
  { title: "Batch & Vintage Tracking", desc: "Monitor every batch from harvest to bottle with precision traceability and quality controls." },
  { title: "Inventory & Cellar Management", desc: "Real-time visibility into stock levels, cellar conditions, and aging timelines." },
  { title: "Sales + POS Integration", desc: "Unified point-of-sale system connecting tasting rooms, online stores, and distribution." },
  { title: "Reporting Dashboards", desc: "Beautiful analytics dashboards with insights on production, sales, and forecasting." },
];

export default function FeaturesSection() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".feat-card", {
        scrollTrigger: { trigger: ref.current, start: "top 80%" },
        y: 50, opacity: 0, duration: 0.8, stagger: 0.15, ease: "power3.out",
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="features" ref={ref} className="py-24 md:py-32 px-6 section-dark relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <img src={featImg} alt="" className="w-full h-full object-cover" loading="lazy" width={1280} height={854} />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-accent text-sm tracking-[0.3em] uppercase mb-4">Features</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
            Crafted for <span className="text-gradient-gold">Excellence</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f, i) => (
            <div key={i} className="feat-card p-8 bg-card/80 backdrop-blur-sm rounded-sm border border-border hover:border-accent/40 transition-all duration-500 group">
              <div className="w-12 h-0.5 bg-accent mb-6 group-hover:w-20 transition-all duration-500" />
              <h3 className="font-serif text-xl font-semibold text-foreground mb-3 group-hover:text-accent transition-colors">{f.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
