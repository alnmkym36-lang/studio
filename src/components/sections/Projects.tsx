"use client";

import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Residential Building Development",
    description: "Managed end-to-end design and construction of a luxury multi-unit complex, optimizing for structural longevity.",
    tools: ["AutoCAD", "Revit", "MS Project"],
    impact: "Delivered 10% under budget, 100% safety record.",
    imageId: "project-residential"
  },
  {
    title: "Infrastructure Improvement Project",
    description: "Full-scale upgrade of urban infrastructure, focusing on road network expansion and smart utility integration.",
    tools: ["Civil 3D", "ArcGIS", "Python"],
    impact: "Improved traffic flow by 20%, reduced utility costs.",
    imageId: "project-infrastructure"
  },
  {
    title: "Industrial Facility Layout",
    description: "Optimization of workspace and machinery flow for a high-output manufacturing plant using lean principles.",
    tools: ["SolidWorks", "Lean Principles", "AutoCAD"],
    impact: "Increased production capacity by 15% through flow optimization.",
    imageId: "project-industrial"
  },
  {
    title: "Smart Engineering Dashboard",
    description: "Custom-built real-time monitoring system for multi-site project coordination and resource tracking.",
    tools: ["Power BI", "SQL", "Azure"],
    impact: "Reduced reporting overhead by 30%, enhanced decision speed.",
    imageId: "project-dashboard"
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-sm font-bold text-primary uppercase tracking-[0.3em] mb-4">Portfolio</h2>
          <h3 className="text-4xl md:text-5xl font-black font-headline">Featured Projects</h3>
        </div>
        
        <div className="grid md:grid-cols-2 gap-10">
          {projects.map((project, index) => {
            const imageData = PlaceHolderImages.find(img => img.id === project.imageId);
            return (
              <div key={index} className="glass-card rounded-3xl overflow-hidden group flex flex-col h-full border-white/5 hover:border-primary/20">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image 
                    src={imageData?.imageUrl || `https://picsum.photos/seed/${index}/800/600`}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    data-ai-hint={imageData?.imageHint || "engineering"}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-80" />
                  
                  <div className="absolute top-6 right-6">
                    <div className="w-12 h-12 rounded-full bg-primary/20 backdrop-blur-md border border-white/20 flex items-center justify-center text-primary opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                      <ArrowUpRight className="h-6 w-6" />
                    </div>
                  </div>
                </div>
                
                <div className="p-10 flex flex-col flex-grow relative">
                  <div className="absolute top-0 left-10 w-12 h-1 bg-primary transform -translate-y-1/2" />
                  
                  <h4 className="text-2xl font-bold mb-4 tracking-tight group-hover:text-primary transition-colors">{project.title}</h4>
                  <p className="text-muted-foreground mb-8 text-sm leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tools.map((tool, i) => (
                      <Badge key={i} variant="outline" className="bg-white/5 border-white/10 px-3 py-1 font-medium text-[10px] uppercase tracking-wider text-accent/80">
                        {tool}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="mt-auto pt-8 border-t border-white/5 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] mb-1">Project Impact</p>
                      <p className="text-lg font-bold text-foreground/90">{project.impact}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
