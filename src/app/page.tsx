import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -z-10 animate-pulse duration-10000" />
      <div className="absolute bottom-1/4 -right-20 w-[400px] h-[400px] bg-tertiary/5 rounded-full blur-[100px] -z-10" />

      <div className="container mx-auto px-6 py-24 z-10">
        <div className="flex flex-col md:flex-row items-center gap-16 md:gap-24">
          
          {/* Visual Side (Asymmetrical) */}
          <div className="relative w-full md:w-1/2 flex justify-center md:justify-end order-2 md:order-1">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-primary-container rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full bg-surface-container flex items-center justify-center ring-1 ring-primary/20 overflow-hidden shadow-2xl">
                <span className="text-6xl md:text-8xl select-none">👤</span>
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div className="w-full md:w-1/2 flex flex-col items-start text-left order-1 md:order-2">
            <div className="inline-block px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase tracking-[0.2em] mb-6">
              Engineering Excellence
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl mb-6 leading-[0.9] text-gradient">
              Your Name
            </h1>
            
            <p className="text-xl md:text-2xl font-medium text-muted-foreground mb-8 max-w-xl">
              Full Stack Engineer & <span className="text-foreground">Digital Architect</span> building high-fidelity web experiences.
            </p>

            <p className="text-lg text-muted-foreground/80 mb-10 max-w-md leading-relaxed">
              Transforming complex problems into elegant, machined-quality digital solutions through precision and intentional design.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Button asChild size="lg" className="bg-gradient-to-r from-primary to-primary-container text-primary-foreground hover:opacity-90 shadow-xl transition-all glow-primary border-none h-12 px-8 font-bold">
                <Link href="/chat">Talk to Me</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="bg-surface-low border-primary/20 hover:bg-surface-container hover:text-primary transition-all h-12 px-8">
                <Link href="/projects">View Projects</Link>
              </Button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}