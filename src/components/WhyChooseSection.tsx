import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import whyImg from "@/assets/why-choose.jpg";

gsap.registerPlugin(ScrollTrigger);

const reasons = [
  { title: "Built for Premium Brands", desc: "Our solutions reflect the sophistication your brand demands." },
  { title: "Elegant & Powerful Systems", desc: "Beautiful interfaces backed by robust, scalable architecture." },
  { title: "Supports Growth & Exports", desc: "From local sales to international distribution, we scale with you." },
];

export default function WhyChooseSection() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".why-card", {
        scrollTrigger: { trigger: ref.current, start: "top 80%" },
        y: 40, opacity: 0, duration: 0.8, stagger: 0.2, ease: "power3.out",
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="py-24 md:py-32 px-6 relative overflow-hidden">
      <div className="absolute inset-0 opacity-15">
        <img src={whyImg} alt="" className="w-full h-full object-cover" loading="lazy" width={1280} height={854} />
      </div>
      <div className="absolute inset-0 bg-background/85" />
      <div className="relative z-10 max-w-7xl mx-auto text-center">
        <p className="text-accent text-sm tracking-[0.3em] uppercase mb-4">Why Clickmasters</p>
        <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-16">
          The <span className="text-gradient-gold">Difference</span>
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {reasons.map((r, i) => (
            <div key={i} className="why-card p-10 bg-card/60 backdrop-blur-sm border border-border rounded-sm hover:border-accent/40 transition-all duration-500">
              <div className="gold-divider mx-auto mb-6" />
              <h3 className="font-serif text-xl font-semibold text-foreground mb-3">{r.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
