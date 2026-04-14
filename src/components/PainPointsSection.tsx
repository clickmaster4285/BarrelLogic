import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import painImg from "@/assets/pain-points.jpg";

gsap.registerPlugin(ScrollTrigger);

const pains = [
  { icon: "📋", text: "Manual tracking of wine batches?" },
  { icon: "📦", text: "Inefficient inventory systems?" },
  { icon: "🔗", text: "Disconnected sales channels?" },
  { icon: "📈", text: "Hard to scale operations?" },
];

export default function PainPointsSection() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".pain-card", {
        scrollTrigger: { trigger: ref.current, start: "top 80%" },
        y: 50, opacity: 0, duration: 0.8, stagger: 0.15, ease: "power3.out",
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="py-24 md:py-32 px-6 section-dark">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-accent text-sm tracking-[0.3em] uppercase mb-4">The Challenge</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
            Sound <span className="text-gradient-gold">Familiar?</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {pains.map((p, i) => (
              <div key={i} className="pain-card p-6 bg-card rounded-sm border border-border hover:border-accent/40 transition-all duration-300 group">
                <span className="text-3xl mb-4 block">{p.icon}</span>
                <p className="text-foreground font-serif text-lg group-hover:text-accent transition-colors">{p.text}</p>
              </div>
            ))}
          </div>
          <div className="relative">
            <img src={painImg} alt="Winery owner struggling with paperwork" className="w-full rounded-sm opacity-80" loading="lazy" width={1280} height={854} />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
