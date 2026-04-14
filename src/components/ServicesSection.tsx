import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import servicesImg from "@/assets/services.jpg";

gsap.registerPlugin(ScrollTrigger);

const services = [
  { num: "01", title: "Winery POS", desc: "Elegant point-of-sale systems designed for tasting rooms, wine clubs, and events." },
  { num: "02", title: "Custom Software", desc: "Bespoke applications built around your unique winemaking processes and workflows." },
  { num: "03", title: "Cloud Integrations", desc: "Seamless connections to your existing tools — ERP, accounting, ecommerce, and more." },
  { num: "04", title: "Data Analytics", desc: "Transform raw data into actionable insights with sophisticated reporting tools." },
];

export default function ServicesSection() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".svc-item", {
        scrollTrigger: { trigger: ref.current, start: "top 80%" },
        x: -40, opacity: 0, duration: 0.8, stagger: 0.15, ease: "power3.out",
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="services" ref={ref} className="py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div>
          <p className="text-accent text-sm tracking-[0.3em] uppercase mb-4">Our Services</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-12">
            Tailored <span className="text-gradient-gold">Solutions</span>
          </h2>
          <div className="space-y-8">
            {services.map((s, i) => (
              <div key={i} className="svc-item flex gap-6 group cursor-default">
                <span className="text-accent/40 font-serif text-2xl font-bold group-hover:text-accent transition-colors">{s.num}</span>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-1 group-hover:text-accent transition-colors">{s.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="relative">
          <img src={servicesImg} alt="Luxury wine tasting room" className="w-full rounded-sm" loading="lazy" width={1280} height={854} />
          <div className="absolute -bottom-6 -left-6 w-48 h-48 border border-accent/20 rounded-sm" />
        </div>
      </div>
    </section>
  );
}
