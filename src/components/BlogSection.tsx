import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import blog1Img from "@/assets/blog1.jpg";
import blog2Img from "@/assets/blog2.jpg";

gsap.registerPlugin(ScrollTrigger);

const blogs = [
  {
    img: blog1Img,
    title: "Digital Transformation in Wineries",
    excerpt: "How modern wineries are leveraging technology to enhance quality, streamline operations, and reach global markets.",
    date: "March 2026",
  },
  {
    img: blog2Img,
    title: "Managing Vineyards with Tech",
    excerpt: "From precision agriculture to IoT sensors — the tools reshaping vineyard management for the next generation.",
    date: "February 2026",
  },
];

export default function BlogSection() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".blog-card", {
        scrollTrigger: { trigger: ref.current, start: "top 80%" },
        y: 50, opacity: 0, duration: 0.8, stagger: 0.2, ease: "power3.out",
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="blog" ref={ref} className="py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-accent text-sm tracking-[0.3em] uppercase mb-4">Insights</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
            From the <span className="text-gradient-gold">Cellar</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-10">
          {blogs.map((b, i) => (
            <article key={i} className="blog-card group cursor-pointer">
              <div className="overflow-hidden rounded-sm mb-6">
                <img
                  src={b.img}
                  alt={b.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                  width={800}
                  height={544}
                />
              </div>
              <p className="text-accent/60 text-xs tracking-[0.2em] uppercase mb-2">{b.date}</p>
              <h3 className="font-serif text-2xl font-semibold text-foreground group-hover:text-accent transition-colors mb-3">{b.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{b.excerpt}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
