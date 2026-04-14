import { useEffect, useRef } from "react";
import aboutImg from "@/assets/about-cellar.jpg";

export default function AboutSection() {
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
    <section id="about" ref={ref} className="py-20 md:py-28 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="anim text-wine text-sm tracking-[0.3em] uppercase mb-4 font-semibold">About Clickmasters</p>
          <h2 className="anim font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
            Where Innovation<br />Meets <span className="text-gradient-wine">Viticulture</span>
          </h2>
          <div className="anim wine-divider mb-8" />
          <p className="anim text-muted-foreground leading-relaxed mb-4">
            At Clickmasters, we specialize in building sophisticated digital solutions tailored for the wine and vineyard industry. Our team combines deep technology expertise with a genuine passion for winemaking traditions.
          </p>
          <p className="anim text-muted-foreground leading-relaxed">
            From boutique family vineyards to large-scale wineries, we craft elegant software that streamlines operations, enhances customer experiences, and preserves the artistry of winemaking in the digital age.
          </p>
        </div>
        <div className="anim relative">
          <div className="absolute -inset-3 border border-wine/20 rounded-sm" />
          <img src={aboutImg} alt="Wine cellar with oak barrels" className="w-full rounded-sm" loading="lazy" width={1280} height={854} />
        </div>
      </div>
    </section>
  );
}
