import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Contact() {
  return (
    <div className="relative min-h-[90vh] flex flex-col bg-background overflow-hidden items-center justify-center">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/4 -right-20 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[140px] -z-10" />
      <div className="absolute bottom-1/4 -left-20 w-[500px] h-[500px] bg-tertiary/5 rounded-full blur-[120px] -z-10" />

      <div className="container mx-auto px-6 py-24 z-10">
        <div className="max-w-4xl mx-auto">
          
          <div className="flex flex-col md:flex-row items-start gap-12 md:gap-24">
            
            {/* Contact Header */}
            <div className="w-full md:w-1/2">
              <div className="inline-block px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase tracking-[0.2em] mb-8">
                Connect
              </div>
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-gradient leading-[0.9] mb-8">
                Let's Build the Future.
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed mb-12 max-w-md">
                Whether you have a specific project architectural challenge or just want to explore a new collaboration, I'm always open to high-fidelity engineering discussions.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4 group cursor-pointer">
                  <div className="w-12 h-12 rounded-xl bg-surface-low border border-primary/10 flex items-center justify-center group-hover:bg-surface-highest transition-colors">
                    <span className="text-xl">📧</span>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-muted-foreground/60 mb-1">Email</p>
                    <a href="mailto:your.email@example.com" className="text-lg font-medium hover:text-primary transition-colors">your.email@example.com</a>
                  </div>
                </div>

                <div className="flex items-center gap-4 group cursor-pointer">
                  <div className="w-12 h-12 rounded-xl bg-surface-low border border-primary/10 flex items-center justify-center group-hover:bg-surface-highest transition-colors">
                    <span className="text-xl">💻</span>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-muted-foreground/60 mb-1">GitHub</p>
                    <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer" className="text-lg font-medium hover:text-primary transition-colors">github.com/yourusername</a>
                  </div>
                </div>

                <div className="flex items-center gap-4 group cursor-pointer">
                  <div className="w-12 h-12 rounded-xl bg-surface-low border border-primary/10 flex items-center justify-center group-hover:bg-surface-highest transition-colors">
                    <span className="text-xl">💼</span>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-muted-foreground/60 mb-1">LinkedIn</p>
                    <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noopener noreferrer" className="text-lg font-medium hover:text-primary transition-colors">linkedin.com/in/yourusername</a>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Section */}
            <div className="w-full md:w-1/2 flex flex-col items-center md:items-end justify-center py-12 md:py-0">
              <div className="relative group p-8 md:p-12 glass-morphism rounded-[40px] border border-primary/10 w-full flex flex-col items-center text-center">
                <div className="absolute -top-6 bg-gradient-to-r from-primary to-primary-container px-6 py-2 rounded-full text-primary-foreground font-bold text-xs uppercase tracking-widest shadow-xl glow-primary">
                  Available Now
                </div>
                
                <h3 className="text-2xl font-bold mb-6 pt-4">Engineering Inquiry</h3>
                <p className="text-muted-foreground text-sm mb-10 leading-relaxed max-w-[280px]">
                  Direct access for architectural consultation and senior development roles.
                </p>

                <div className="flex flex-col gap-4 w-full">
                  <Button asChild size="lg" className="bg-gradient-to-r from-primary to-primary-container text-primary-foreground hover:opacity-90 shadow-xl transition-all glow-primary border-none h-14 rounded-2xl font-bold">
                    <Link href="mailto:your.email@example.com">Schedule a Call</Link>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="bg-surface-low border-primary/20 hover:bg-surface-container hover:text-primary transition-all h-14 rounded-2xl">
                    <Link href="/resume.pdf" target="_blank">Download Technical CV</Link>
                  </Button>
                </div>

                <div className="mt-8 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-tertiary animate-pulse" />
                  <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-muted-foreground/60">Response time: &lt; 24h</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}