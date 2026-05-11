"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Rocket } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Services", href: "#services" },
  { name: "Contact", href: "#contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-[100] transition-all duration-500 px-6 py-6",
      isScrolled ? "bg-background/80 backdrop-blur-xl border-b border-white/5 py-4 translate-y-0" : "bg-transparent"
    )}>
      <div className="container mx-auto flex items-center justify-between">
        <a href="#home" className="flex items-center space-x-3 group">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-primary-foreground shadow-lg shadow-primary/20 group-hover:rotate-12 transition-transform">
            <span className="font-black text-xl italic">B</span>
          </div>
          <div className="flex flex-col -space-y-1">
            <span className="text-xl font-black tracking-tighter uppercase">Ramadan</span>
            <span className="text-[10px] font-bold text-primary uppercase tracking-[0.4em]">EngineerFlow</span>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center space-x-2">
          <div className="flex items-center px-2 py-1 bg-white/5 rounded-full border border-white/5 mr-4">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="px-4 py-2 text-xs font-bold text-muted-foreground hover:text-primary transition-colors uppercase tracking-widest relative group"
              >
                {link.name}
                <span className="absolute bottom-1 left-4 right-4 h-0.5 bg-primary transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              </a>
            ))}
          </div>
          <Button size="sm" className="rounded-full px-8 h-10 font-bold uppercase tracking-widest text-[11px]" asChild>
            <a href="#contact">Hire Me</a>
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden text-foreground p-2 rounded-xl bg-white/5"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-0 h-screen bg-background/98 backdrop-blur-2xl z-50 p-10 flex flex-col items-center justify-center space-y-8 animate-in fade-in duration-300">
          <button 
            className="absolute top-8 right-8 p-3 rounded-full bg-white/5"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <X className="h-8 w-8" />
          </button>
          
          <div className="flex flex-col items-center space-y-6 w-full">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-3xl font-black uppercase tracking-tighter hover:text-primary transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <Button size="lg" className="w-full max-w-xs rounded-full h-16 text-xl font-black uppercase tracking-widest mt-10" asChild>
              <a href="#contact" onClick={() => setIsMobileMenuOpen(false)}>Start a Project</a>
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
