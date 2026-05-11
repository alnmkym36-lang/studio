import { 
  BarChart3, 
  ClipboardCheck, 
  HardHat, 
  Map as MapIcon, 
  PencilRuler, 
  Search 
} from "lucide-react";

const services = [
  { title: "Engineering Consultation", icon: Search, desc: "Expert technical advice and feasibility studies for complex projects." },
  { title: "Project Planning", icon: BarChart3, desc: "Detailed scheduling, resource allocation, and risk management strategies." },
  { title: "Technical Drawings Review", icon: PencilRuler, desc: "Rigorous assessment of AutoCAD and Revit designs for compliance." },
  { title: "Site Supervision", icon: HardHat, desc: "On-site quality assurance and management of daily operations." },
  { title: "BOQ Preparation", icon: ClipboardCheck, desc: "Precise Bills of Quantities and estimation for procurement." },
  { title: "Engineering Reports", icon: MapIcon, desc: "Comprehensive structural and site analysis reports for stakeholders." },
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-secondary/10 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-full h-[500px] bg-engineering-grid opacity-10 [mask-image:linear-gradient(to_top,black,transparent)]" />
      
      <div className="container mx-auto px-6 text-center relative z-10">
        <h2 className="text-sm font-bold text-primary uppercase tracking-[0.3em] mb-4">Core Offerings</h2>
        <h3 className="text-4xl md:text-5xl font-black mb-16 font-headline">Professional Services</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="glass-card p-12 rounded-3xl group transition-all duration-500 hover:border-primary/40 text-left relative overflow-hidden">
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/5 rounded-full transition-all group-hover:scale-150 duration-700" />
              
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-8 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                <service.icon className="h-8 w-8" />
              </div>
              
              <h4 className="text-2xl font-bold mb-4 tracking-tight group-hover:text-primary transition-colors">{service.title}</h4>
              <p className="text-muted-foreground leading-relaxed mb-6">
                {service.desc}
              </p>
              
              <div className="flex items-center text-primary font-bold text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                Learn More <span className="ml-2">→</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
