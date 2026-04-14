import { useEffect, useRef } from "react";
import blog1Img from "@/assets/blog1.jpg";
import blog2Img from "@/assets/blog2.jpg";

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
    let cancelled = false;
    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ default: gsap }, { ScrollTrigger }]) => {
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      gsap.from(ref.current!.querySelectorAll(".anim"), {
        scrollTrigger: { trigger: ref.current, start: "top 85%" },
        y: 30, opacity: 0, duration: 0.6, stagger: 0.15, ease: "power2.out",
      });
    });
    return () => { cancelled = true; };
  }, []);

  return (
    <section id="blog" ref={ref} className="py-20 md:py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="anim text-wine text-sm tracking-[0.3em] uppercase mb-4 font-semibold">Insights</p>
          <h2 className="anim font-serif text-4xl md:text-5xl font-bold text-foreground">
            From the <span className="text-gradient-wine">Cellar</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {blogs.map((b, i) => (
            <article key={i} className="anim group cursor-pointer">
              <div className="overflow-hidden rounded-sm mb-5">
                <img
                  src={b.img}
                  alt={b.title}
                  className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  width={800}
                  height={544}
                />
              </div>
              <p className="text-wine/50 text-xs tracking-[0.2em] uppercase mb-2">{b.date}</p>
              <h3 className="font-serif text-2xl font-semibold text-foreground group-hover:text-wine transition-colors mb-2">{b.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{b.excerpt}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
