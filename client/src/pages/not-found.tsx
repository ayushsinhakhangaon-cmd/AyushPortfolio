import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4" data-testid="page-not-found">
      <div className="text-center max-w-md">
        <div className="mb-8">
          <span className="font-mono text-8xl font-bold text-neon-pink neon-text-pink" data-testid="text-404-code">
            404
          </span>
        </div>
        
        <h1 className="font-mono text-2xl font-bold text-foreground mb-4" data-testid="text-404-title">
          Page Not Found
        </h1>
        
        <p className="text-muted-foreground mb-8" data-testid="text-404-description">
          The page you're looking for doesn't exist or has been moved to another dimension.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/">
            <Button className="gap-2 font-mono" data-testid="button-go-home">
              <Home className="w-4 h-4" />
              Go Home
            </Button>
          </Link>
          <Button 
            variant="secondary" 
            className="gap-2 font-mono"
            onClick={() => window.history.back()}
            data-testid="button-go-back"
          >
            <ArrowLeft className="w-4 h-4" />
            Go Back
          </Button>
        </div>
      </div>
    </div>
  );
}
