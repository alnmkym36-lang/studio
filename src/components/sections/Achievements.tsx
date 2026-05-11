import { CheckCircle2, TrendingUp, Users2, Workflow } from "lucide-react";

const achievements = [
  { 
    title: "Workflow Optimization", 
    description: "Pioneered standardized documentation templates, boosting team output and consistency.", 
    icon: Workflow,
    metric: "25%",
    label: "Efficiency Increase"
  },
  { 
    title: "On-Time Delivery", 
    description: "Successfully steered 5+ complex infrastructure projects from inception to handover.", 
    icon: CheckCircle2,
    metric: "100%",
    label: "Completion Rate"
  },
  { 
    title: "Error Reduction", 
    description: "Implemented rigorous cross-departmental review protocols, minimizing site revisions.", 
    icon: TrendingUp,
    metric: "15%",
    label: "Cost Savings"
  },
  { 
    title: "Stakeholder Trust", 
    description: "Enhanced reporting accuracy for executive boards, enabling data-driven milestones.", 
    icon: Users2,
    metric: "30%",
    label: "Reporting Precision"
  },
];

export function Achievements() {
  return (
    <section id="achievements" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-sm font-bold text-primary uppercase tracking-[0.3em] mb-4">Milestones</h2>
          <h3 className="text-4xl md:text-5xl font-black font-headline">Key Achievements</h3>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {achievements.map((item, index) => (
            <div key={index} className="relative group">
              <div className="glass-card p-10 rounded-3xl text-center border-white/5 hover:border-primary/30 h-full flex flex-col items-center">
                <div className="w-16 h-16 rounded-2xl bg-primary/5 flex items-center justify-center mb-8 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500 shadow-inner">
                  <item.icon className="h-8 w-8" />
                </div>
                
                <div className="text-primary font-black text-6xl mb-2 italic tracking-tighter drop-shadow-sm">
                  {item.metric}
                </div>
                
                <div className="text-[10px] font-bold text-accent uppercase tracking-[0.2em] mb-6">
                  {item.label}
                </div>
                
                <h4 className="text-xl font-bold mb-4 tracking-tight">{item.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
