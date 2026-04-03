import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Contact() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-xl mx-auto text-center">
        <h1 className="text-3xl font-bold mb-4">Get in Touch</h1>
        <p className="text-muted-foreground mb-8">
          Have a question or want to work together? Feel free to reach out!
        </p>

        <div className="flex flex-col gap-4 mb-8">
          <a
            href="mailto:your.email@example.com"
            className="flex items-center justify-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <span>📧</span>
            your.email@example.com
          </a>
          
          <a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <span>💻</span>
            github.com/yourusername
          </a>
          
          <a
            href="https://linkedin.com/in/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <span>💼</span>
            linkedin.com/in/yourusername
          </a>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg">
            <Link href="mailto:your.email@example.com">Hire Me</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/resume.pdf" target="_blank">Download CV</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}