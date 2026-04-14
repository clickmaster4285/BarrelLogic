import { useEffect, useRef } from "react";
import featImg from "@/assets/features.jpg";

const features = [
  { title: "Batch & Vintage Tracking", desc: "Monitor every batch from harvest to bottle with precision traceability and quality controls." },
  { title: "Inventory & Cellar Management", desc: "Real-time visibility into stock levels, cellar conditions, and aging timelines." },
  { title: "Sales + POS Integration", desc: "Unified point-of-sale connecting tasting rooms, online stores, and distribution." },
  { title: "Reporting Dashboards", desc: "Beautiful analytics with insights on production, sales, and forecasting." },
];

export default function FeaturesSection() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ default: gsap }, { ScrollTrigger }]) => {
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      gsap.from(ref.current!.querySelectorAll(".anim"), {
        scrollTrigger: { trigger: ref.current, start: "top 85%" },
        y: 30, opacity: 0, duration: 0.6, stagger: 0.1, ease: "power2.out",
      });
    });
    return () => { cancelled = true; };
  }, []);

  return (
    <section id="features" ref={ref} className="py-20 md:py-28 px-6 section-dark relative overflow-hidden">
      <div className="absolute inset-0 opacity-8">
        <img src={featImg} alt="" className="w-full h-full object-cover" loading="lazy" width={1280} height={854} />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-burgundy/30 to-background/95" />
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="anim text-wine text-sm tracking-[0.3em] uppercase mb-4 font-semibold">Features</p>
          <h2 className="anim font-serif text-4xl md:text-5xl font-bold text-foreground">
            Crafted for <span className="text-gradient-wine">Excellence</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <div key={i} className="anim p-7 bg-card/70 backdrop-blur-sm rounded-sm border border-wine/20 hover:border-wine/50 transition-all duration-500 group">
              <div className="w-10 h-0.5 bg-wine mb-5 group-hover:w-16 transition-all duration-500" />
              <h3 className="font-serif text-lg font-semibold text-foreground mb-2 group-hover:text-wine transition-colors">{f.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
