export default function Footer() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="py-12 px-6 border-t border-wine/20 bg-background/50">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Column */}
          <div className="space-y-3">
<button onClick={() => scrollTo("#hero")} className="flex items-center gap-2 font-serif text-2xl tracking-wider">              <img src="/BarrelLogic-icon.png" alt="BarrelLogic" className="h-6 w-6" />             <span className="text-gradient-gold">BarrelLogic</span>          </button>
            <p className="text-muted-foreground text-sm">
              Elevating winery operations through innovative technology solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm tracking-widest uppercase text-wine font-semibold">Quick Links</h4>
            <ul className="space-y-2">
              {["About", "Solutions", "Features", "Services"].map((link) => (
                <li key={link}>
                  <button
                    onClick={() => scrollTo(`#${link.toLowerCase().replace(" ", "-")}`)}
                    className="text-muted-foreground text-sm hover:text-wine transition-colors"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className="space-y-3">
            <h4 className="text-sm tracking-widest uppercase text-wine font-semibold">Resources</h4>
            <ul className="space-y-2">
              {["Case Studies", "Blog", "Contact"].map((link) => (
                <li key={link}>
                  <button
                    onClick={() => scrollTo(`#${link.toLowerCase().replace(" ", "-")}`)}
                    className="text-muted-foreground text-sm hover:text-wine transition-colors"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-3">
            <h4 className="text-sm tracking-widest uppercase text-wine font-semibold">Get In Touch</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Email: marketing@clickmasters.pk</li>
              <li>Phone: +92 333-1116842</li>
              <li>Mon - Sat: 9AM - 6PM</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-wine/20 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} BarrelLogic by Clickmasters. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy", "Terms", "Careers"].map((l) => (
              <a 
                key={l} 
                href="#" 
                className="text-muted-foreground text-sm hover:text-wine transition-colors"
              >
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}