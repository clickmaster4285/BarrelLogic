import { useEffect, useRef, useState } from "react";

export default function ContactSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    let cancelled = false;
    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ default: gsap }, { ScrollTrigger }]) => {
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      gsap.from(ref.current!.querySelectorAll(".anim"), {
        scrollTrigger: { trigger: ref.current, start: "top 85%" },
        y: 30, opacity: 0, duration: 0.6, stagger: 0.08, ease: "power2.out",
      });
    });
    return () => { cancelled = true; };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" ref={ref} className="py-20 md:py-28 px-6 section-wine">
      <div className="max-w-3xl mx-auto text-center">
        <p className="anim text-gold text-sm tracking-[0.3em] uppercase mb-4 font-semibold">Get in Touch</p>
        <h2 className="anim font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
          Start Your <span className="text-gradient-gold">Journey</span>
        </h2>
        <p className="anim text-muted-foreground mb-10">
          Ready to elevate your winery operations? Let's craft something extraordinary together.
        </p>

        {submitted ? (
          <div className="anim p-10 bg-card border border-wine/30 rounded-sm">
            <p className="font-serif text-2xl text-wine">Thank you!</p>
            <p className="text-muted-foreground mt-2">We'll be in touch within 24 hours.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5 text-left">
            <div className="anim grid md:grid-cols-2 gap-5">
              <div>
                <label className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-2 block">Name</label>
                <input required type="text" className="w-full bg-card border border-wine/20 rounded-sm px-4 py-3 text-foreground focus:border-wine focus:outline-none transition-colors" />
              </div>
              <div>
                <label className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-2 block">Email</label>
                <input required type="email" className="w-full bg-card border border-wine/20 rounded-sm px-4 py-3 text-foreground focus:border-wine focus:outline-none transition-colors" />
              </div>
            </div>
            <div className="anim">
              <label className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-2 block">Company</label>
              <input type="text" className="w-full bg-card border border-wine/20 rounded-sm px-4 py-3 text-foreground focus:border-wine focus:outline-none transition-colors" />
            </div>
            <div className="anim">
              <label className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-2 block">Message</label>
              <textarea required rows={4} className="w-full bg-card border border-wine/20 rounded-sm px-4 py-3 text-foreground focus:border-wine focus:outline-none transition-colors resize-none" />
            </div>
            <button type="submit" className="anim w-full py-4 bg-wine text-primary-foreground font-semibold tracking-widest uppercase text-sm rounded-sm hover:bg-wine-deep transition-all duration-300 hover:shadow-[0_0_30px_rgba(120,30,30,0.4)] border border-wine/50">
              Send Message
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
