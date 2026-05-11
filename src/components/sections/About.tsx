import { Award, Briefcase, GraduationCap, MapPin } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-24 bg-secondary/10 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/5 blur-[100px] pointer-events-none" />
      
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="relative order-2 lg:order-1">
            <div className="aspect-square max-w-[500px] mx-auto rounded-[2rem] bg-gradient-to-br from-primary/20 to-accent/10 border border-white/10 relative overflow-hidden flex items-center justify-center p-16 group technical-border">
              <div className="absolute inset-0 bg-engineering-grid opacity-30" />
              
              <svg viewBox="0 0 200 200" className="w-full h-full text-primary/30 group-hover:scale-105 transition-transform duration-700 animate-pulse">
                <rect x="20" y="20" width="160" height="160" stroke="currentColor" fill="none" strokeWidth="0.5" />
                <circle cx="100" cy="100" r="60" stroke="currentColor" fill="none" strokeWidth="0.5" />
                <path d="M100 20 L100 180 M20 100 L180 100" stroke="currentColor" strokeWidth="0.5" />
                <path d="M40 40 L160 160 M40 160 L160 40" stroke="currentColor" strokeWidth="0.5" strokeDasharray="5,5" />
                <circle cx="100" cy="100" r="5" fill="currentColor" fillOpacity="0.5" />
                <rect x="80" y="80" width="40" height="40" stroke="currentColor" fill="none" strokeWidth="1" />
              </svg>

              <div className="absolute top-8 left-8 glass-card p-4 rounded-xl border border-primary/20 animate-in fade-in zoom-in duration-700 delay-300">
                <Award className="h-6 w-6 text-accent mb-1" />
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Certified PE</p>
              </div>

              <div className="absolute -bottom-6 -right-6 glass-card p-8 rounded-2xl border border-primary/20 shadow-2xl">
                <p className="text-5xl font-black text-primary tracking-tighter">8+</p>
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mt-1">Years of<br/>Excellence</p>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <h2 className="text-sm font-bold text-primary uppercase tracking-[0.4em] mb-4">The Engineer</h2>
            <h3 className="text-4xl md:text-5xl font-black mb-8 font-headline leading-tight">Innovative Mind,<br/>Technical Precision</h3>
            
            <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
              <p>
                I am <span className="text-foreground font-bold">Bilal Ahmed Ramadan</span>, a Professional Engineer based in Cairo, Egypt. My career is built on a foundation of precision and a commitment to transforming complex engineering challenges into practical, efficient solutions.
              </p>
              <p>
                With extensive experience across the project lifecycle, I specialize in technical planning, site coordination, and design review. I bridge the gap between conceptual design and high-quality field execution.
              </p>
              
              <div className="grid grid-cols-2 gap-6 pt-6">
                <div className="flex items-start gap-3">
                  <div className="mt-1 p-2 rounded-lg bg-primary/10 text-primary">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-foreground font-bold text-sm">Location</h4>
                    <p className="text-sm">Cairo, Egypt</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 p-2 rounded-lg bg-primary/10 text-primary">
                    <Briefcase className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-foreground font-bold text-sm">Available for</h4>
                    <p className="text-sm">Global Consultation</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
