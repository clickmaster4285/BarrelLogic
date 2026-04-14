import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mail, Phone, MapPin, Send, Clock, Navigation, MessageSquare } from "lucide-react";
import { toast } from "sonner";

gsap.registerPlugin(ScrollTrigger);

// Location data
const LOCATION = {
  fullAddress:
    "Paris Shopping Mall, 4th floor, Main PWD Rd, PWD Housing Society Sector A, Islamabad, Punjab 45700, Pakistan",
};

const MAP_EMBED_URL = `https://www.google.com/maps?q=${encodeURIComponent(
  LOCATION.fullAddress
)}&output=embed`;

export default function ContactSection() {
  const ref = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  
  // Form state
  const [form, setForm] = useState({ 
    name: "", 
    email: "", 
    phone: "", 
    message: "" 
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // GSAP animation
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

  // Submit handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Button animation
    if (btnRef.current) {
      gsap.fromTo(btnRef.current, { scale: 1 }, { scale: 1.05, duration: 0.15, yoyo: true, repeat: 1 });
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
          phone: form.phone,
        }),
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}: ${res.statusText}`);
      }

      const data = await res.json();

      if (data.success) {
        toast.success("Message sent successfully!");
        setForm({ name: "", email: "", phone: "", message: "" });
      } else {
        toast.error(data.message || "Something went wrong");
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to send. Please try again or email marketing@clickmasters.pk");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section 
      id="contact" 
      ref={ref} 
      className="py-20 md:py-28 px-6 section-wine relative bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/hero-vineyard.jpg')" }}
    >
      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-black/50"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <p className="anim text-gold text-sm tracking-[0.3em] uppercase mb-4 font-semibold">Get in Touch</p>
          <h2 className="anim font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            Start Your <span className="text-gradient-gold">Journey</span>
          </h2>
          <p className="anim text-muted-foreground max-w-2xl mx-auto">
            Ready to elevate your winery operations? Let's craft something extraordinary together.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Form Section */}
          <div className="anim">
            <div className="bg-card/95 backdrop-blur-sm border border-wine/30 rounded-sm p-8">
              <div className="flex gap-2 items-center mb-6">
                <MessageSquare className="w-5 h-5 text-gold" />
                <h3 className="font-serif text-xl font-bold text-foreground">Send us a message</h3>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-2 block">Full Name</label>
                  <input 
                    required
                    type="text" 
                    value={form.name} 
                    placeholder="Enter full name"
                    onChange={(e) => setForm({ ...form, name: e.target.value })} 
                    className="w-full bg-background/50 border border-wine/20 rounded-sm px-4 py-3 text-foreground focus:border-wine focus:outline-none transition-colors" 
                  />
                </div>
                
                <div>
                  <label className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-2 block">Email</label>
                  <input 
                    required
                    type="email" 
                    value={form.email} 
                    placeholder="Enter your email"
                    onChange={(e) => setForm({ ...form, email: e.target.value })} 
                    className="w-full bg-background/50 border border-wine/20 rounded-sm px-4 py-3 text-foreground focus:border-wine focus:outline-none transition-colors" 
                  />
                </div>
                
                <div>
                  <label className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-2 block">Phone Number (Optional)</label>
                  <input 
                    type="tel" 
                    value={form.phone} 
                    placeholder="+92 30000 00000"
                    onChange={(e) => setForm({ ...form, phone: e.target.value })} 
                    className="w-full bg-background/50 border border-wine/20 rounded-sm px-4 py-3 text-foreground focus:border-wine focus:outline-none transition-colors" 
                  />
                </div>
                
                <div>
                  <label className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-2 block">Message</label>
                  <textarea 
                    required
                    rows={4} 
                    placeholder="Enter your message"
                    value={form.message} 
                    onChange={(e) => setForm({ ...form, message: e.target.value })} 
                    className="w-full bg-background/50 border border-wine/20 rounded-sm px-4 py-3 text-foreground focus:border-wine focus:outline-none transition-colors resize-none" 
                  />
                </div>
                
                <button 
                  ref={btnRef} 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full py-4 bg-wine text-primary-foreground font-semibold tracking-widest uppercase text-sm rounded-sm hover:bg-wine-deep transition-all duration-300 hover:shadow-[0_0_30px_rgba(120,30,30,0.4)] border border-wine/50 disabled:opacity-70 flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" /> 
                  {isSubmitting ? "Sending Message..." : "Send Message"}
                </button>
              </form>
            </div>
          </div>

          {/* Info Section */}
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Address Card */}
              <div className="anim bg-card/95 backdrop-blur-sm border border-wine/30 rounded-sm p-4 flex gap-3">
                <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-sm text-foreground">Address</p>
                  <p className="text-xs text-muted-foreground">
                    {LOCATION.fullAddress}
                  </p>
                </div>
              </div>

              {/* Email Card */}
              <div className="anim bg-card/95 backdrop-blur-sm border border-wine/30 rounded-sm p-4 flex gap-3">
                <Mail className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-sm text-foreground">Email</p>
                  <p className="text-xs text-muted-foreground">marketing@clickmasters.pk</p>
                  <p className="text-xs text-muted-foreground">info@clickmasters.pk</p>
                </div>
              </div>

              {/* Phone Card */}
              <div className="anim bg-card/95 backdrop-blur-sm border border-wine/30 rounded-sm p-4 flex gap-3">
                <Phone className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-sm text-foreground">Phone</p>
                  <p className="text-xs text-muted-foreground">+92 333-1116842</p>
                  <p className="text-xs text-muted-foreground">+92 332-5394285</p>
                </div>
              </div>

              {/* Hours Card */}
              <div className="anim bg-card/95 backdrop-blur-sm border border-wine/30 rounded-sm p-4 flex gap-3">
                <Clock className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-sm text-foreground">Hours</p>
                  <p className="text-xs text-muted-foreground">Mon - Sat: 9AM - 6PM</p>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="anim bg-card/95 backdrop-blur-sm border border-wine/30 rounded-sm overflow-hidden h-64">
              <iframe
                src={MAP_EMBED_URL}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                title="Location"
                className="w-full h-full"
              />
            </div>

            {/* Directions Link */}
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
                LOCATION.fullAddress
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="anim inline-flex items-center gap-2 text-gold text-sm hover:underline"
            >
              <Navigation className="w-4 h-4" />
              Get Directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}