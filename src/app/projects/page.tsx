import Link from "next/link";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "Project One",
    description: "A modern web application built with Next.js and React.",
    tech: ["Next.js", "TypeScript", "Tailwind"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Project Two",
    description: "Full-stack application with authentication and database.",
    tech: ["Node.js", "Express", "PostgreSQL"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Project Three",
    description: "Mobile-first responsive website with modern design.",
    tech: ["React", "CSS", "Framer Motion"],
    liveUrl: "#",
    githubUrl: "#",
  },
];

export default function Projects() {
  return (
    <div className="relative min-h-screen bg-background pt-32 pb-24">
      {/* Decorative ambient background */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] -z-10" />
      
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mb-16">
          <div className="inline-block px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase tracking-[0.2em] mb-6">
            Portfolio
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight text-gradient">
            Selected Works
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            A curation of digital products and high-fidelity experiments built with a focus on precision and performance.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="group relative">
              {/* Card Glow Effect on Hover */}
              <div className="absolute -inset-0.5 bg-gradient-to-br from-primary/20 to-tertiary/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500" />
              
              <Card className="relative h-full flex flex-col no-line-card rounded-xl overflow-hidden hover:bg-surface-highest/50 transition-colors duration-300">
                <CardHeader className="pb-4">
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-10 h-10 rounded-lg bg-surface-low border border-primary/10 flex items-center justify-center text-primary">
                      {index + 1}
                    </div>
                  </div>
                  <CardTitle className="text-2xl font-bold group-hover:text-primary transition-colors">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="text-muted-foreground/80 leading-relaxed pt-2">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="flex-1">
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="text-[10px] uppercase tracking-wider font-bold bg-secondary px-2.5 py-1 rounded-md text-secondary-foreground ring-1 ring-primary/5"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </CardContent>
                
                <CardFooter className="gap-3 pt-6 pb-8">
                  <Button asChild size="sm" className="bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 border-none font-bold">
                    <Link href={project.liveUrl}>Visit Project</Link>
                  </Button>
                  <Button asChild size="sm" variant="ghost" className="text-muted-foreground hover:text-foreground">
                    <Link href={project.githubUrl}>Source Code</Link>
                  </Button>
                </CardFooter>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}