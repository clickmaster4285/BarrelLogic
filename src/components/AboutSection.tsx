import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import aboutImg from "@/assets/about-cellar.jpg";

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-text", {
        scrollTrigger: { trigger: ref.current, start: "top 80%" },
        x: -60, opacity: 0, duration: 1, ease: "power3.out", stagger: 0.2,
      });
      gsap.from(".about-img", {
        scrollTrigger: { trigger: ref.current, start: "top 80%" },
        x: 60, opacity: 0, duration: 1, ease: "power3.out",
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={ref} className="py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div>
          <p className="about-text text-accent text-sm tracking-[0.3em] uppercase mb-4">About Clickmasters</p>
          <h2 className="about-text font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
            Where Innovation<br />Meets <span className="text-gradient-gold">Viticulture</span>
          </h2>
          <div className="about-text gold-divider mb-8" />
          <p className="about-text text-muted-foreground leading-relaxed mb-6">
            At Clickmasters, we specialize in building sophisticated digital solutions tailored for the wine and vineyard industry. Our team combines deep technology expertise with a genuine passion for winemaking traditions.
          </p>
          <p className="about-text text-muted-foreground leading-relaxed">
            From boutique family vineyards to large-scale wineries, we craft elegant software that streamlines operations, enhances customer experiences, and preserves the artistry of winemaking in the digital age.
          </p>
        </div>
        <div className="about-img relative">
          <div className="absolute -inset-4 border border-accent/20 rounded-sm" />
          <img src={aboutImg} alt="Wine cellar with oak barrels" className="w-full rounded-sm" loading="lazy" width={1280} height={854} />
        </div>
      </div>
    </section>
  );
}
