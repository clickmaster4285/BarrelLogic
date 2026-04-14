import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import solutionImg from "@/assets/solution.jpg";

gsap.registerPlugin(ScrollTrigger);

export default function SolutionSection() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".sol-content", {
        scrollTrigger: { trigger: ref.current, start: "top 80%" },
        y: 60, opacity: 0, duration: 1, ease: "power3.out", stagger: 0.2,
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="solution" ref={ref} className="py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div className="sol-content relative order-2 md:order-1">
          <img src={solutionImg} alt="Wine management software on tablet" className="w-full rounded-sm" loading="lazy" width={1280} height={854} />
          <div className="absolute inset-0 border border-accent/10 rounded-sm" />
        </div>
        <div className="order-1 md:order-2">
          <p className="sol-content text-accent text-sm tracking-[0.3em] uppercase mb-4">Our Solution</p>
          <h2 className="sol-content font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
            Precision Meets<br /><span className="text-gradient-gold">Tradition</span>
          </h2>
          <div className="sol-content gold-divider mb-8" />
          <p className="sol-content text-muted-foreground leading-relaxed mb-6">
            Our platform seamlessly blends cutting-edge technology with the timeless art of winemaking. Experience intuitive interfaces designed for every step — from grape to glass.
          </p>
          <p className="sol-content text-muted-foreground leading-relaxed">
            Whether you're managing a single vineyard or a global portfolio, our solutions scale with your ambitions while preserving the craft that defines your brand.
          </p>
        </div>
      </div>
    </section>
  );
}
