import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  { num: "01", title: "Discovery", desc: "We learn your operations, challenges, and goals through in-depth consultation." },
  { num: "02", title: "Customization", desc: "Our team designs and builds solutions perfectly tailored to your winery." },
  { num: "03", title: "Deployment", desc: "Seamless rollout with hands-on training and support for your entire team." },
  { num: "04", title: "Optimization", desc: "Continuous refinement based on real data and evolving business needs." },
];

export default function HowItWorksSection() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".step-item", {
        scrollTrigger: { trigger: ref.current, start: "top 80%" },
        y: 50, opacity: 0, duration: 0.8, stagger: 0.2, ease: "power3.out",
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="py-24 md:py-32 px-6 section-dark">
      <div className="max-w-5xl mx-auto text-center">
        <p className="text-accent text-sm tracking-[0.3em] uppercase mb-4">Process</p>
        <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-16">
          How It <span className="text-gradient-gold">Works</span>
        </h2>
        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((s, i) => (
            <div key={i} className="step-item relative">
              <span className="text-6xl font-serif font-bold text-accent/15">{s.num}</span>
              <h3 className="font-serif text-xl font-semibold text-foreground mt-2 mb-3">{s.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 -right-4 w-8 h-px bg-accent/30" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
