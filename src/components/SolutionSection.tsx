import { useEffect, useRef } from "react";
import solutionImg from "@/assets/solution.jpg";

export default function SolutionSection() {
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
    <section id="solution" ref={ref} className="py-20 md:py-28 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="anim relative order-2 md:order-1">
          <img src={solutionImg} alt="Wine management software on tablet" className="w-full rounded-sm" loading="lazy" width={1280} height={854} />
          <div className="absolute inset-0 border border-wine/10 rounded-sm" />
        </div>
        <div className="order-1 md:order-2">
          <p className="anim text-wine text-sm tracking-[0.3em] uppercase mb-4 font-semibold">Our Solution</p>
          <h2 className="anim font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
            Precision Meets<br /><span className="text-gradient-wine">Tradition</span>
          </h2>
          <div className="anim wine-divider mb-8" />
          <p className="anim text-muted-foreground leading-relaxed mb-4">
            Our platform seamlessly blends cutting-edge technology with the timeless art of winemaking. Experience intuitive interfaces designed for every step — from grape to glass.
          </p>
          <p className="anim text-muted-foreground leading-relaxed">
            Whether you're managing a single vineyard or a global portfolio, our solutions scale with your ambitions while preserving the craft that defines your brand.
          </p>
        </div>
      </div>
    </section>
  );
}
