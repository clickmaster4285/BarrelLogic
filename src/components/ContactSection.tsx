import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ContactSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact-el", {
        scrollTrigger: { trigger: ref.current, start: "top 80%" },
        y: 40, opacity: 0, duration: 0.8, stagger: 0.1, ease: "power3.out",
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" ref={ref} className="py-24 md:py-32 px-6 section-dark">
      <div className="max-w-3xl mx-auto text-center">
        <p className="contact-el text-accent text-sm tracking-[0.3em] uppercase mb-4">Get in Touch</p>
        <h2 className="contact-el font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
          Start Your <span className="text-gradient-gold">Journey</span>
        </h2>
        <p className="contact-el text-muted-foreground mb-12">
          Ready to elevate your winery operations? Let's craft something extraordinary together.
        </p>

        {submitted ? (
          <div className="contact-el p-12 bg-card border border-accent/30 rounded-sm">
            <p className="font-serif text-2xl text-accent">Thank you!</p>
            <p className="text-muted-foreground mt-2">We'll be in touch within 24 hours.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6 text-left">
            <div className="contact-el grid md:grid-cols-2 gap-6">
              <div>
                <label className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-2 block">Name</label>
                <input required type="text" className="w-full bg-card border border-border rounded-sm px-4 py-3 text-foreground focus:border-accent focus:outline-none transition-colors" />
              </div>
              <div>
                <label className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-2 block">Email</label>
                <input required type="email" className="w-full bg-card border border-border rounded-sm px-4 py-3 text-foreground focus:border-accent focus:outline-none transition-colors" />
              </div>
            </div>
            <div className="contact-el">
              <label className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-2 block">Company</label>
              <input type="text" className="w-full bg-card border border-border rounded-sm px-4 py-3 text-foreground focus:border-accent focus:outline-none transition-colors" />
            </div>
            <div className="contact-el">
              <label className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-2 block">Message</label>
              <textarea required rows={5} className="w-full bg-card border border-border rounded-sm px-4 py-3 text-foreground focus:border-accent focus:outline-none transition-colors resize-none" />
            </div>
            <button
              type="submit"
              className="contact-el w-full py-4 bg-accent text-accent-foreground font-semibold tracking-widest uppercase text-sm rounded-sm hover:bg-accent/90 transition-all duration-300 hover:shadow-[0_0_30px_rgba(200,170,80,0.3)]"
            >
              Send Message
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
