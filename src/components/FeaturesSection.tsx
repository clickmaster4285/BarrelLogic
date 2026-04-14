import { useEffect, useRef } from "react";
import featImg from "@/assets/features.jpg";
import { BarChart3, PackageSearch, ShoppingCart, Wine } from "lucide-react";

const features = [
  { 
    icon: Wine,
    title: "Batch & Vintage Tracking", 
    desc: "Monitor every batch from harvest to bottle with precision traceability and quality controls.",
    color: "from-wine/20 to-transparent"
  },
  { 
    icon: PackageSearch,
    title: "Inventory & Cellar Management", 
    desc: "Real-time visibility into stock levels, cellar conditions, and aging timelines.",
    color: "from-wine/20 to-transparent"
  },
  { 
    icon: ShoppingCart,
    title: "Sales + POS Integration", 
    desc: "Unified point-of-sale connecting tasting rooms, online stores, and distribution.",
    color: "from-wine/20 to-transparent"
  },
  { 
    icon: BarChart3,
    title: "Reporting Dashboards", 
    desc: "Beautiful analytics with insights on production, sales, and forecasting.",
    color: "from-wine/20 to-transparent"
  },
];

export default function FeaturesSection() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ default: gsap }, { ScrollTrigger }]) => {
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      
      const elements = ref.current!.querySelectorAll(".anim");
      gsap.set(elements, { y: 0, opacity: 1 });
      
      gsap.from(elements, {
        scrollTrigger: { 
          trigger: ref.current, 
          start: "top 85%",
          toggleActions: "play none none reverse"
        },
        y: 30, 
        opacity: 0, 
        duration: 0.8, 
        stagger: 0.15, 
        ease: "back.out(0.7)",
      });
    });
    return () => { cancelled = true; };
  }, []);

  return (
    <section id="features" ref={ref} className="py-20 md:py-28 px-6 section-dark relative overflow-hidden">
      <div className="absolute inset-0 opacity-8">
        <img src={featImg} alt="" className="w-full h-full object-cover" loading="lazy" width={1280} height={854} />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-background/98 via-burgundy/40 to-background/98" />
      
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="anim text-wine text-sm tracking-[0.3em] uppercase mb-4 font-semibold" style={{ opacity: 1 }}>
            Features
          </p>
          <h2 className="anim font-serif text-4xl md:text-5xl font-bold text-foreground" style={{ opacity: 1 }}>
            Crafted for <span className="text-gradient-wine">Excellence</span>
          </h2>
          <div className="w-20 h-px bg-gradient-to-r from-transparent via-wine to-transparent mx-auto mt-6" />
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f, i) => (
            <div 
              key={i} 
              className="anim group relative bg-gradient-to-b from-card/90 to-card/70 backdrop-blur-sm rounded-lg border border-wine/20 hover:border-wine/40 transition-all duration-500 hover:shadow-2xl hover:-translate-y-1 overflow-hidden"
              style={{ opacity: 1 }}
            >
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-wine/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Top accent line */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-wine/0 via-wine/60 to-wine/0 scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />
              
              <div className="p-7 relative z-10">
                {/* Icon circle */}
                <div className="mb-6">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-wine/15 to-wine/5 border border-wine/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <f.icon className="w-6 h-6 text-wine stroke-[1.5]" />
                  </div>
                </div>
                
                {/* Title with decorative dot */}
                <h3 className="font-serif text-xl font-semibold text-foreground mb-3 group-hover:text-wine transition-colors duration-300">
                  {f.title}
                </h3>
                
                {/* Description */}
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {f.desc}
                </p>
                
             
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}