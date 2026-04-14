import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import heroVineyard from "@/assets/hero-vineyard.jpg";
import heroWinePour from "@/assets/hero-wine-pour.jpg";
import heroSunset from "@/assets/hero-sunset.jpg";

const slides = [heroVineyard, heroWinePour, heroSunset];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(headlineRef.current, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, ease: "power3.out", delay: 0.3 });
      gsap.fromTo(subRef.current, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.6 });
      gsap.fromTo(ctaRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", delay: 0.9 });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="hero" ref={heroRef} className="relative h-screen overflow-hidden">
      {slides.map((slide, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-[2000ms] ease-in-out"
          style={{ opacity: current === i ? 1 : 0 }}
        >
          <img
            src={slide}
            alt="Vineyard landscape"
            className="w-full h-full object-cover scale-110"
            width={1920}
            height={1080}
            {...(i === 0 ? {} : { loading: "lazy" as const })}
          />
        </div>
      ))}
      <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background" />

      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6 max-w-4xl mx-auto">
        <div className="gold-divider mx-auto mb-8" />
        <h1 ref={headlineRef} className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold leading-tight tracking-tight">
          <span className="text-gradient-gold">Refine Your Craft.</span>
          <br />
          <span className="text-foreground">Elevate Your Business.</span>
        </h1>
        <p ref={subRef} className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
          Smart digital solutions for modern wineries & vineyards.
        </p>
        <button
          ref={ctaRef}
          onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
          className="mt-10 px-10 py-4 bg-accent text-accent-foreground font-semibold tracking-widest uppercase text-sm rounded-sm hover:bg-accent/90 transition-all duration-300 hover:shadow-[0_0_30px_rgba(200,170,80,0.3)]"
        >
          Schedule a Consultation
        </button>
      </div>
    </section>
  );
}
