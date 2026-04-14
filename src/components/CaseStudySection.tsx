import { useEffect, useRef } from "react";
import caseImg from "@/assets/case-study.jpg";

export default function CaseStudySection() {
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
    <section id="case-studies" ref={ref} className="py-20 md:py-28 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="anim">
          <img src={caseImg} alt="Successful vineyard owner" className="w-full rounded-sm" loading="lazy" width={1280} height={854} />
        </div>
        <div>
          <p className="anim text-wine text-sm tracking-[0.3em] uppercase mb-4 font-semibold">Case Study</p>
          <h2 className="anim font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
            Scaling a <span className="text-gradient-wine">Premium Vineyard</span>
          </h2>
          <div className="anim wine-divider mb-6" />
          <p className="anim text-muted-foreground leading-relaxed mb-4">
            A family-owned vineyard in Napa Valley was struggling with manual processes that couldn't keep pace with their growing production. Disconnected systems meant lost batches, missed orders, and frustrated staff.
          </p>
          <p className="anim text-muted-foreground leading-relaxed mb-6">
            After implementing our integrated platform, they achieved a 40% reduction in operational overhead, 3x faster order processing, and expanded to international distribution within 18 months.
          </p>
          <div className="anim grid grid-cols-3 gap-4">
            {[
              { val: "40%", label: "Cost Reduction" },
              { val: "3x", label: "Faster Orders" },
              { val: "18mo", label: "Global Reach" },
            ].map((stat, i) => (
              <div key={i} className="text-center p-4 bg-card/50 rounded-sm border border-wine/20">
                <p className="text-2xl font-serif font-bold text-gradient-wine">{stat.val}</p>
                <p className="text-muted-foreground text-xs mt-1 tracking-wider uppercase">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
