import { useEffect, useRef } from "react";
import painImg from "@/assets/pain-points.jpg";

const pains = [
  { icon: "📋", text: "Manual tracking of wine batches?" },
  { icon: "📦", text: "Inefficient inventory systems?" },
  { icon: "🔗", text: "Disconnected sales channels?" },
  { icon: "📈", text: "Hard to scale operations?" },
];

export default function PainPointsSection() {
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
    <section ref={ref} className="py-20 md:py-28 px-6 section-wine">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="anim text-gold text-sm tracking-[0.3em] uppercase mb-4 font-semibold">The Challenge</p>
          <h2 className="anim font-serif text-4xl md:text-5xl font-bold text-foreground">
            Sound <span className="text-gradient-gold">Familiar?</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {pains.map((p, i) => (
              <div key={i} className="anim p-6 bg-card/60 backdrop-blur-sm rounded-sm border border-wine/30 hover:border-wine transition-all duration-300 group">
                <span className="text-3xl mb-3 block">{p.icon}</span>
                <p className="text-foreground font-serif text-lg group-hover:text-wine transition-colors">{p.text}</p>
              </div>
            ))}
          </div>
          <div className="anim relative">
            <img src={painImg} alt="Winery owner struggling with paperwork" className="w-full rounded-sm" loading="lazy" width={1280} height={854} />
            <div className="absolute inset-0 bg-gradient-to-t from-burgundy/60 to-transparent rounded-sm" />
          </div>
        </div>
      </div>
    </section>
  );
}
