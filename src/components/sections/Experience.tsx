import { Building2, Calendar, Circle } from "lucide-react";

const experiences = [
  {
    role: "Project Engineer",
    company: "InnovateBuild Solutions",
    period: "Jan 2021 - Present",
    description: "Leading multi-disciplinary teams in high-stakes infrastructure and commercial projects.",
    points: [
      "Oversaw full project lifecycles for major commercial developments exceeding $50M.",
      "Managed multi-disciplinary technical aspects ensuring strict regulatory compliance and safety standards.",
      "Implemented streamlined workflow protocols, reducing delivery time by 10% across key phases."
    ]
  },
  {
    role: "Technical Office Engineer",
    company: "Apex Engineering Group",
    period: "Jun 2018 - Dec 2020",
    description: "Strategic documentation and design coordination for large-scale government contracts.",
    points: [
      "Prepared detailed technical reports and BOQ documentation for complex government contracts.",
      "Conducted rigorous design reviews and coordination between architects and site engineers.",
      "Supported technical documentation for 15+ high-profile infrastructure bids with 80% success rate."
    ]
  },
  {
    role: "Site Engineer",
    company: "ConstructPro Inc.",
    period: "Aug 2016 - May 2018",
    description: "Hands-on site supervision and execution management for residential complexes.",
    points: [
      "Supervised daily site activities ensuring safety and quality standards were consistently exceeded.",
      "Coordinated with subcontractors and suppliers to maintain aggressive project schedules.",
      "Resolved immediate on-site technical issues, minimizing downtime and cost overruns by 15%."
    ]
  }
];

export function Experience() {
  return (
    <section id="experience" className="py-24 bg-secondary/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-sm font-bold text-primary uppercase tracking-[0.3em] mb-4">Career Journey</h2>
          <h3 className="text-4xl md:text-5xl font-black font-headline">Professional Experience</h3>
        </div>
        
        <div className="max-w-5xl mx-auto">
          {experiences.map((exp, index) => (
            <div key={index} className="relative pl-12 pb-16 last:pb-0 group">
              {/* Timeline Line */}
              {index !== experiences.length - 1 && (
                <div className="absolute left-[11px] top-6 bottom-0 w-[2px] bg-gradient-to-b from-primary/50 to-transparent" />
              )}
              
              {/* Timeline Node */}
              <div className="absolute left-0 top-1 w-6 h-6 rounded-full border-4 border-background bg-primary shadow-[0_0_15px_rgba(77,169,245,0.5)] z-10 group-hover:scale-125 transition-transform" />
              
              <div className="glass-card p-8 rounded-2xl border-white/5 relative overflow-hidden group-hover:border-primary/30 transition-all">
                <div className="absolute top-0 right-0 p-8 opacity-[0.03] text-primary pointer-events-none">
                  <span className="text-8xl font-black italic tracking-tighter">{index + 1}</span>
                </div>
                
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
                  <div>
                    <h4 className="text-2xl font-bold text-primary mb-2 flex items-center gap-2">
                      {exp.role}
                    </h4>
                    <div className="flex flex-wrap gap-4 text-sm font-medium">
                      <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10">
                        <Building2 className="h-3.5 w-3.5 text-accent" />
                        {exp.company}
                      </span>
                      <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10">
                        <Calendar className="h-3.5 w-3.5 text-accent" />
                        {exp.period}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-foreground/80 font-medium mb-6 italic border-l-2 border-accent/30 pl-4">
                  {exp.description}
                </p>

                <ul className="grid md:grid-cols-1 gap-4">
                  {exp.points.map((point, i) => (
                    <li key={i} className="flex items-start text-muted-foreground text-sm leading-relaxed">
                      <Circle className="h-1.5 w-1.5 fill-primary text-primary mt-2 mr-4 shrink-0" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
