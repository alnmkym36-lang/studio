"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronDown } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function Hero() {
  const coverImage = PlaceHolderImages.find(img => img.id === "hero-cover");

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image/Cover */}
      <div className="absolute inset-0 z-0">
        <Image 
          src={coverImage?.imageUrl || "https://picsum.photos/seed/engineering/1920/1080"}
          alt="Hero Background"
          fill
          className="object-cover opacity-20"
          priority
          data-ai-hint={coverImage?.imageHint || "engineering background"}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background to-background" />
      </div>

      <div className="absolute inset-0 z-0 bg-engineering-grid opacity-30 pointer-events-none" />
      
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

      <div 
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2 opacity-50 animate-bounce cursor-pointer z-20" 
        onClick={() => document.getElementById('about')?.scrollIntoView()}
      >
        <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Scroll</span>
        <ChevronDown className="h-5 w-5" />
      </div>
    </section>
  );
}
