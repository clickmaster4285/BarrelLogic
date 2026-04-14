import { useEffect, useRef } from "react";
import whyImg from "@/assets/why-choose.jpg";

const reasons = [
  { title: "Built for Premium Brands", desc: "Our solutions reflect the sophistication your brand demands." },
  { title: "Elegant & Powerful Systems", desc: "Beautiful interfaces backed by robust, scalable architecture." },
  { title: "Supports Growth & Exports", desc: "From local sales to international distribution, we scale with you." },
];

export default function WhyChooseSection() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ default: gsap }, { ScrollTrigger }]) => {
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      
      // Set initial styles BEFORE animation to ensure text is visible
      const elements = ref.current!.querySelectorAll(".anim");
      gsap.set(elements, { y: 0, opacity: 1 });
      
      // Create the animation
      gsap.from(elements, {
        scrollTrigger: { 
          trigger: ref.current, 
          start: "top 85%",
          toggleActions: "play none none reverse"
        },
        y: 30, 
        opacity: 0, 
        duration: 0.8, 
        stagger: 0.2, 
        ease: "back.out(0.7)",
      });
    });
    return () => { cancelled = true; };
  }, []);

  return (
    <section ref={ref} className="py-20 md:py-28 px-6 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <img src={whyImg} alt="" className="w-full h-full object-cover" loading="lazy" width={1280} height={854} />
      </div>
      <div className="absolute inset-0 bg-background/95" />
      <div className="relative z-10 max-w-7xl mx-auto text-center">
        <p className="anim text-wine text-sm tracking-[0.3em] uppercase mb-4 font-semibold" style={{ opacity: 1 }}>
          Why BarrelLogic
        </p>
        <h2 className="anim font-serif text-4xl md:text-5xl font-bold text-foreground mb-14" style={{ opacity: 1 }}>
          The <span className="text-gradient-wine">Difference</span>
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {reasons.map((r, i) => (
            <div 
              key={i} 
              className="anim p-8 bg-card/80 backdrop-blur-sm border border-wine/20 rounded-sm hover:border-wine/50 transition-all duration-500"
              style={{ opacity: 1 }}
            >
              <div className="wine-divider mx-auto mb-5" />
              <h3 className="font-serif text-xl font-semibold text-foreground mb-3">{r.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}