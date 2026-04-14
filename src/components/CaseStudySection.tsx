import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import caseImg from "@/assets/case-study.jpg";

gsap.registerPlugin(ScrollTrigger);

export default function CaseStudySection() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".case-content", {
        scrollTrigger: { trigger: ref.current, start: "top 80%" },
        y: 50, opacity: 0, duration: 1, stagger: 0.2, ease: "power3.out",
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="case-studies" ref={ref} className="py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div className="case-content relative">
          <img src={caseImg} alt="Successful vineyard owner" className="w-full rounded-sm" loading="lazy" width={1280} height={854} />
        </div>
        <div>
          <p className="case-content text-accent text-sm tracking-[0.3em] uppercase mb-4">Case Study</p>
          <h2 className="case-content font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
            Scaling a <span className="text-gradient-gold">Premium Vineyard</span>
          </h2>
          <div className="case-content gold-divider mb-8" />
          <p className="case-content text-muted-foreground leading-relaxed mb-6">
            A family-owned vineyard in Napa Valley was struggling with manual processes that couldn't keep pace with their growing production. Disconnected systems meant lost batches, missed orders, and frustrated staff.
          </p>
          <p className="case-content text-muted-foreground leading-relaxed mb-8">
            After implementing our integrated platform, they achieved a 40% reduction in operational overhead, 3x faster order processing, and expanded to international distribution within 18 months.
          </p>
          <div className="case-content grid grid-cols-3 gap-6">
            {[
              { val: "40%", label: "Cost Reduction" },
              { val: "3x", label: "Faster Orders" },
              { val: "18mo", label: "Global Reach" },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-3xl font-serif font-bold text-gradient-gold">{stat.val}</p>
                <p className="text-muted-foreground text-xs mt-1 tracking-wider uppercase">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
