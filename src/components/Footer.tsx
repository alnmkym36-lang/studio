import { Linkedin, Github, Twitter, MapPin, Mail, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="py-20 bg-background border-t border-white/5 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-primary-foreground font-black text-xl italic shadow-lg shadow-primary/20">
                B
              </div>
              <div className="flex flex-col -space-y-1">
                <span className="text-xl font-black uppercase tracking-tighter">Ramadan</span>
                <span className="text-[10px] font-bold text-primary uppercase tracking-[0.4em]">EngineerFlow</span>
              </div>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed mb-8 max-w-xs">
              Providing precision-engineered solutions for complex infrastructure and technical challenges worldwide.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-primary transition-all text-muted-foreground hover:text-primary-foreground border border-white/5">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-primary transition-all text-muted-foreground hover:text-primary-foreground border border-white/5">
                <Github className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-primary transition-all text-muted-foreground hover:text-primary-foreground border border-white/5">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-sm font-bold uppercase tracking-[0.3em] text-foreground mb-8">Navigation</h4>
            <ul className="space-y-4">
              {["Home", "About", "Skills", "Experience", "Projects", "Services"].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-muted-foreground hover:text-primary transition-colors text-sm font-medium">{link}</a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm font-bold uppercase tracking-[0.3em] text-foreground mb-8">Services</h4>
            <ul className="space-y-4">
              {["Consultation", "Planning", "Drawing Review", "Site Supervision", "Reports"].map((link) => (
                <li key={link}>
                  <a href="#services" className="text-muted-foreground hover:text-primary transition-colors text-sm font-medium">{link}</a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm font-bold uppercase tracking-[0.3em] text-foreground mb-8">Contact Info</h4>
            <ul className="space-y-6">
              <li className="flex items-start space-x-3 text-sm">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <span className="text-muted-foreground">bilal.engineer@example.com</span>
              </li>
              <li className="flex items-start space-x-3 text-sm">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <span className="text-muted-foreground">+20 100 000 0000</span>
              </li>
              <li className="flex items-start space-x-3 text-sm">
                <MapPin className="h-5 w-5 text-primary shrink-0" />
                <span className="text-muted-foreground">Cairo, Egypt</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          <p className="text-sm text-muted-foreground font-medium">
            © {new Date().getFullYear()} Bilal Ahmed Ramadan. All rights reserved.
          </p>
          <div className="flex items-center space-x-8 text-xs font-bold uppercase tracking-widest text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
