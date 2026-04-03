import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="flex flex-col items-center text-center gap-8">
        <div className="w-32 h-32 rounded-full bg-muted flex items-center justify-center">
          <span className="text-4xl">👤</span>
        </div>
        
        <div>
          <h1 className="text-4xl font-bold mb-2">Your Name</h1>
          <p className="text-xl text-muted-foreground">Full Stack Developer</p>
        </div>

        <p className="text-lg max-w-2xl text-muted-foreground">
          Building beautiful web experiences with modern technologies.
          Passionate about creating efficient and user-friendly applications.
        </p>

        <Button asChild size="lg">
          <Link href="/chat">Talk to Me</Link>
        </Button>
      </div>
    </div>
  );
}