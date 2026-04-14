import { useEffect, useRef } from "react";

const steps = [
  { num: "01", title: "Discovery", desc: "We learn your operations, challenges, and goals through in-depth consultation." },
  { num: "02", title: "Customization", desc: "Our team designs and builds solutions perfectly tailored to your winery." },
  { num: "03", title: "Deployment", desc: "Seamless rollout with hands-on training and support for your entire team." },
  { num: "04", title: "Optimization", desc: "Continuous refinement based on real data and evolving business needs." },
];

export default function HowItWorksSection() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ default: gsap }, { ScrollTrigger }]) => {
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      gsap.from(ref.current!.querySelectorAll(".anim"), {
        scrollTrigger: { trigger: ref.current, start: "top 85%" },
        y: 30, opacity: 0, duration: 0.6, stagger: 0.15, ease: "power2.out",
      });
    });
    return () => { cancelled = true; };
  }, []);

  return (
    <section ref={ref} className="py-20 md:py-28 px-6 section-wine">
      <div className="max-w-5xl mx-auto text-center">
        <p className="anim text-gold text-sm tracking-[0.3em] uppercase mb-4 font-semibold">Process</p>
        <h2 className="anim font-serif text-4xl md:text-5xl font-bold text-foreground mb-14">
          How It <span className="text-gradient-gold">Works</span>
        </h2>
        <div className="grid md:grid-cols-4 gap-6">
          {steps.map((s, i) => (
            <div key={i} className="anim relative">
              <span className="text-5xl font-serif font-bold text-background">{s.num}</span>
              <h3 className="font-serif text-xl font-semibold text-foreground mt-2 mb-2">{s.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-6 -right-3 w-6 h-px bg-wine/40" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
