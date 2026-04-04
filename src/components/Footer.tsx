export default function Footer() {
  return (
    <footer className="py-12 mt-auto bg-background/50">
      <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} My Portfolio. All rights reserved.
      </div>
    </footer>
  );
}