import { 
  DraftingCompass, 
  Layers, 
  FileText, 
  Cpu, 
  Lightbulb, 
  Users, 
  ShieldCheck, 
  MessageSquareText 
} from "lucide-react";

const skills = [
  { name: "Engineering Design", icon: DraftingCompass, description: "Advanced conceptual and structural engineering designs with precision." },
  { name: "Project Planning", icon: Layers, description: "Strategic scheduling and resource allocation for multi-phase projects." },
  { name: "Technical Documentation", icon: FileText, description: "Comprehensive reporting and rigorous technical specification management." },
  { name: "AutoCAD Expertise", icon: Cpu, description: "Professional 2D and 3D drafting and parametric modeling proficiency." },
  { name: "Problem Solving", icon: Lightbulb, description: "Innovative solutions for complex technical and operational hurdles." },
  { name: "Site Coordination", icon: Users, description: "Seamless management of multi-disciplinary teams and vendors." },
  { name: "Quality Control", icon: ShieldCheck, description: "Rigorous adherence to international ISO and safety standards." },
  { name: "Communication", icon: MessageSquareText, description: "Clear, effective stakeholder reporting and technical translation." },
];

export function Skills() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 blur-[150px] pointer-events-none" />
      
      <div className="container mx-auto px-6 text-center relative z-10">
        <h2 className="text-sm font-bold text-primary uppercase tracking-[0.3em] mb-4">Core Expertise</h2>
        <h3 className="text-4xl md:text-5xl font-black mb-16 font-headline">Technical Mastery</h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <div key={index} className="glass-card glass-card-hover p-8 rounded-2xl text-left border-white/5 group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-[100px] transition-all group-hover:bg-primary/10" />
              
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform shadow-inner">
                <skill.icon className="h-7 w-7" />
              </div>
              
              <h4 className="text-xl font-bold mb-3 tracking-tight group-hover:text-primary transition-colors">{skill.name}</h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {skill.description}
              </p>
              
              <div className="mt-6 w-0 group-hover:w-full h-0.5 bg-gradient-to-r from-primary to-accent transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
