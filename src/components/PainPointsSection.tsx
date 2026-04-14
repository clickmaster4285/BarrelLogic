import { useEffect, useRef } from "react";
import painImg from "@/assets/pain-points.jpg";
import { ClipboardList, Package, Link2, TrendingUp, BarChart3, Users } from "lucide-react";

const pains = [
  { 
    icon: ClipboardList, 
    text: "Manual tracking of wine batches?",
    description: "Spend hours on spreadsheets instead of focusing on your craft"
  },
  { 
    icon: Package, 
    text: "Inefficient inventory systems?",
    description: "Lost products and missed sales opportunities"
  },
  { 
    icon: Link2, 
    text: "Disconnected sales channels?",
    description: "Inconsistent pricing and stock across platforms"
  },
  { 
    icon: TrendingUp, 
    text: "Hard to scale operations?",
    description: "Growing pains that hold your business back"
  },
  { 
    icon: BarChart3, 
    text: "No real-time data visibility?",
    description: "Making decisions without accurate, up-to-date information"
  },
  { 
    icon: Users, 
    text: "Poor customer insights?",
    description: "Missing opportunities to build lasting relationships"
  },
];

export default function PainPointsSection() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ default: gsap }, { ScrollTrigger }]) => {
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      
      // Set initial visible state
      const elements = ref.current!.querySelectorAll(".anim");
      gsap.set(elements, { y: 0, opacity: 1 });
      
      // Create animation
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
        ease: "back.out(0.6)",
      });
    });
    return () => { cancelled = true; };
  }, []);

  return (
    <section ref={ref} className="py-20 md:py-28 px-6 section-wine relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="anim text-gold text-sm tracking-[0.3em] uppercase mb-4 font-semibold" style={{ opacity: 1 }}>
            The Challenge
          </p>
          <h2 className="anim font-serif text-4xl md:text-5xl font-bold text-foreground" style={{ opacity: 1 }}>
            Sound <span className="text-gradient-gold">Familiar?</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {pains.map((p, i) => (
              <div 
                key={i} 
                className="anim p-4 md:p-6 bg-card/80 backdrop-blur-sm rounded-sm border border-wine/30 hover:border-wine transition-all duration-300 group"
                style={{ opacity: 1 }}
              >
                <p.icon className="w-6 h-6 md:w-8 md:h-8 text-wine mb-2 md:mb-3 block stroke-[1.5]" />
                <p className="text-foreground font-serif text-base md:text-lg group-hover:text-wine transition-colors mb-1 md:mb-2">
                  {p.text}
                </p>
                <p className="text-muted-foreground text-xs md:text-sm">
                  {p.description}
                </p>
              </div>
            ))}
          </div>
          <div className="anim relative" style={{ opacity: 1 }}>
            <img 
              src={painImg} 
              alt="Winery owner struggling with paperwork" 
              className="w-full rounded-sm shadow-2xl" 
              loading="lazy" 
              width={1280} 
              height={854} 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-burgundy/40 to-transparent rounded-sm pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
}