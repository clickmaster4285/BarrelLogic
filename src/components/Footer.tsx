export default function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-border">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="font-serif text-lg text-gradient-gold tracking-wider">CLICKMASTERS</p>
        <p className="text-muted-foreground text-sm">
          © {new Date().getFullYear()} Clickmasters. Crafted with precision.
        </p>
        <div className="flex gap-6">
          {["Privacy", "Terms", "Careers"].map((l) => (
            <a key={l} href="#" className="text-muted-foreground text-sm hover:text-accent transition-colors">{l}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}
