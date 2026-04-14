import { useEffect, useState } from "react";

const testimonials = [
  {
    quote: "Clickmasters transformed our winery operations. The elegance of their software matches the quality of our wines.",
    name: "Isabella Rossi",
    role: "Owner, Rossi Family Vineyards",
  },
  {
    quote: "We went from spreadsheets to a world-class management system. Our team couldn't be happier with the results.",
    name: "James Whitfield",
    role: "COO, Whitfield Estate Wines",
  },
  {
    quote: "The POS integration alone saved us hundreds of hours. It's like having a digital sommelier for our business.",
    name: "Marie Dubois",
    role: "Director, Château Dubois",
  },
  {
    quote: "Their understanding of the wine industry is unmatched. They didn't just build software — they built a partner.",
    name: "Carlos Mendoza",
    role: "Founder, Mendoza Premium Wines",
  },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 md:py-28 px-6 section-wine">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-gold text-sm tracking-[0.3em] uppercase mb-4 font-semibold">Testimonials</p>
        <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-14">
          What Our <span className="text-gradient-gold">Clients Say</span>
        </h2>
        <div className="relative min-h-[220px]">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="absolute inset-0 flex flex-col items-center justify-center transition-all duration-700 px-4"
              style={{ opacity: current === i ? 1 : 0, pointerEvents: current === i ? "auto" : "none" }}
            >
              <p className="font-serif text-xl md:text-2xl text-foreground italic leading-relaxed mb-6">
                "{t.quote}"
              </p>
              <div className="wine-divider mx-auto mb-4" />
              <p className="text-wine font-semibold tracking-wider">{t.name}</p>
              <p className="text-muted-foreground text-sm">{t.role}</p>
            </div>
          ))}
        </div>
        <div className="flex gap-2 justify-center mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-2.5 rounded-full transition-all duration-300 ${current === i ? "bg-wine w-8" : "bg-border w-2.5"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
