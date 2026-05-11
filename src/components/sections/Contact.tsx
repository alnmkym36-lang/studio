"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, Send, Linkedin, Github, Twitter } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-primary/10 blur-[150px] pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20">
          <div>
            <h2 className="text-sm font-bold text-primary uppercase tracking-[0.3em] mb-4">Get In Touch</h2>
            <h3 className="text-4xl md:text-5xl font-black mb-8 font-headline">Let's Discuss Your Next Engineering Solution</h3>
            <p className="text-muted-foreground text-lg mb-12 leading-relaxed">
              Have a complex engineering challenge? Or looking for specialized project coordination? 
              Reach out and let's build something exceptional together.
            </p>

            <div className="grid gap-6">
              {[
                { icon: Mail, label: "Email Me", val: "bilal.engineer@example.com" },
                { icon: Phone, label: "Call Me", val: "+20 100 000 0000" },
                { icon: MapPin, label: "Location", val: "Cairo, Egypt" }
              ].map((item, i) => (
                <div key={i} className="flex items-center space-x-6 glass-card p-6 rounded-2xl border-white/5 hover:border-primary/20 transition-all">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-[10px] text-primary uppercase tracking-[0.2em] font-bold mb-1">{item.label}</p>
                    <p className="text-xl font-bold tracking-tight">{item.val}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-12 flex items-center space-x-4">
              <span className="text-sm font-bold uppercase tracking-widest text-muted-foreground mr-4">Follow Me:</span>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-all">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-all">
                <Github className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-all">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div className="glass-card p-12 rounded-3xl border-white/10 shadow-2xl relative">
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-primary/20 blur-3xl rounded-full" />
            
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="grid sm:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Full Name</label>
                  <Input placeholder="John Doe" className="bg-white/5 border-white/10 h-14 focus:border-primary/50 text-base rounded-xl" />
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Email Address</label>
                  <Input type="email" placeholder="john@example.com" className="bg-white/5 border-white/10 h-14 focus:border-primary/50 text-base rounded-xl" />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Phone Number</label>
                <Input placeholder="+20 000 000 0000" className="bg-white/5 border-white/10 h-14 focus:border-primary/50 text-base rounded-xl" />
              </div>
              <div className="space-y-3">
                <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Your Message</label>
                <Textarea placeholder="How can I assist you with your project?" className="bg-white/5 border-white/10 min-h-[180px] focus:border-primary/50 text-base rounded-xl resize-none" />
              </div>
              <Button size="lg" className="w-full h-16 rounded-xl font-black text-lg uppercase tracking-widest shadow-xl shadow-primary/20 group">
                Send Message <Send className="ml-3 h-5 w-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
