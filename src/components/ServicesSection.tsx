import { useEffect, useRef } from "react";
import servicesImg from "@/assets/services.jpg";

const services = [
  { num: "01", title: "Winery POS", desc: "Elegant point-of-sale systems designed for tasting rooms, wine clubs, and events." },
  { num: "02", title: "Custom Software", desc: "Bespoke applications built around your unique winemaking processes and workflows." },
  { num: "03", title: "Cloud Integrations", desc: "Seamless connections to your existing tools — ERP, accounting, ecommerce, and more." },
  { num: "04", title: "Data Analytics", desc: "Transform raw data into actionable insights with sophisticated reporting tools." },
];

export default function ServicesSection() {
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
    <section id="services" ref={ref} className="py-20 md:py-28 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="anim text-wine text-sm tracking-[0.3em] uppercase mb-4 font-semibold">Our Services</p>
          <h2 className="anim font-serif text-4xl md:text-5xl font-bold text-foreground mb-10">
            Tailored <span className="text-gradient-wine">Solutions</span>
          </h2>
          <div className="space-y-6">
            {services.map((s, i) => (
              <div key={i} className="anim flex gap-5 group cursor-default">
                <span className="text-wine/30 font-serif text-2xl font-bold group-hover:text-wine transition-colors">{s.num}</span>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-1 group-hover:text-wine transition-colors">{s.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="anim relative">
          <img src={servicesImg} alt="Luxury wine tasting room" className="w-full rounded-sm" loading="lazy" width={1280} height={854} />
          <div className="absolute -bottom-4 -left-4 w-32 h-32 border border-wine/20 rounded-sm" />
        </div>
      </div>
    </section>
  );
}
