import { useEffect, useRef, useState } from "react";
import heroVineyard from "@/assets/hero-vineyard.jpg";
import heroWinePour from "@/assets/hero-wine-pour.jpg";
import heroSunset from "@/assets/hero-sunset.jpg";

const slides = [heroVineyard, heroWinePour, heroSunset];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let cancelled = false;
    import("gsap").then(({ default: gsap }) => {
      if (cancelled || !heroRef.current) return;
      const els = heroRef.current.querySelectorAll(".hero-anim");
      gsap.fromTo(els, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power2.out", stagger: 0.2 });
    });
    return () => { cancelled = true; };
  }, []);

  return (
    <section id="hero" ref={heroRef} className="relative h-screen overflow-hidden">
      {slides.map((slide, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-[1500ms] ease-in-out"
          style={{ opacity: current === i ? 1 : 0 }}
        >
          <img
            src={slide}
            alt="Vineyard landscape"
            className="w-full h-full object-cover"
            width={1920}
            height={1080}
            {...(i === 0 ? {} : { loading: "lazy" as const })}
          />
        </div>
      ))}
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-wine-deep/40 to-background" />

      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6 max-w-4xl mx-auto">
        <div className="wine-divider mx-auto mb-8 hero-anim" />
        <h1 className="hero-anim font-serif text-5xl md:text-7xl lg:text-8xl font-bold leading-tight tracking-tight">
          <span className="text-gradient-gold">Refine Your Craft.</span>
          <br />
          <span className="text-foreground">Elevate Your Business.</span>
        </h1>
        <p className="hero-anim mt-6 text-lg md:text-xl text-cream/70 max-w-2xl leading-relaxed">
          Smart digital solutions for modern wineries & vineyards.
        </p>
        <button
          className="hero-anim mt-10 px-10 py-4 bg-wine text-primary-foreground font-semibold tracking-widest uppercase text-sm rounded-sm hover:bg-wine-deep transition-all duration-300 hover:shadow-[0_0_30px_rgba(120,30,30,0.4)] border border-wine/50"
          onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
        >
          Schedule a Consultation
        </button>
      </div>
    </section>
  );
}
