"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronDown, MousePointer2 } from "lucide-react";

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0 z-0 bg-engineering-grid opacity-40" />
      <div className="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px]" />
      
      <svg className="absolute inset-0 w-full h-full opacity-[0.03] pointer-events-none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="smallGrid" width="10" height="10" patternUnits="userSpaceOnUse">
            <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#smallGrid)" />
        <path d="M0 100 L1000 100 M200 0 L200 1000 M0 500 L1000 500 M800 0 L800 1000" stroke="currentColor" strokeWidth="1" />
        <circle cx="200" cy="100" r="4" fill="currentColor" />
        <circle cx="800" cy="500" r="4" fill="currentColor" />
        <path d="M100 200 L400 600" stroke="currentColor" strokeWidth="1" strokeDasharray="10,10" />
      </svg>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-8 animate-in fade-in slide-in-from-left-4 duration-700">
            <span className="w-2 h-2 rounded-full bg-primary animate-ping" />
            <span className="text-xs font-bold text-primary uppercase tracking-[0.2em]">Professional Engineer</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-extrabold leading-[1.1] mb-8 tracking-tighter animate-in fade-in slide-in-from-bottom-4 duration-700">
            Bilal Ahmed <span className="text-gradient">Ramadan</span>
          </h1>
          
          <p className="text-2xl md:text-4xl font-semibold text-foreground/90 mb-8 max-w-3xl leading-tight font-headline animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100">
            Designing Smart Engineering Solutions with <span className="text-accent italic">Precision</span> and Innovation
          </p>
          
          <p className="text-lg text-muted-foreground mb-12 leading-relaxed max-w-2xl animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
            Dedicated results-oriented engineer specializing in technical planning, 
            project coordination, and efficient design review. Transforming complex 
            challenges into practical, high-performance engineering realities.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-5 animate-in fade-in slide-in-from-bottom-10 duration-700 delay-300">
            <Button size="lg" className="rounded-full px-10 h-14 text-base font-bold shadow-lg shadow-primary/20 group" asChild>
              <a href="#projects">
                Explore Projects <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-10 h-14 text-base font-bold border-white/20 hover:bg-white/5 backdrop-blur-sm" asChild>
              <a href="#contact">Get In Touch</a>
            </Button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2 opacity-50 animate-bounce cursor-pointer" onClick={() => document.getElementById('about')?.scrollIntoView()}>
        <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Scroll</span>
        <ChevronDown className="h-5 w-5" />
      </div>
    </section>
  );
}
