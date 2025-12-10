import { lazy, Suspense } from 'react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { profileData } from '@/lib/data';

const Hero3D = lazy(() => import('@/components/Hero3D'));

export default function Home() {
  const scrollToContent = () => {
    window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen">
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <Suspense fallback={
          <div className="absolute inset-0 bg-background animate-pulse" data-testid="hero-fallback" />
        }>
          <Hero3D />
        </Suspense>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <div className="mb-6 inline-block">
            <span className="font-mono text-sm text-neon-cyan tracking-wider uppercase animate-fade-in" data-testid="text-hero-welcome">
              Welcome to my portfolio
            </span>
          </div>
          
          <h1 
            className="font-mono text-4xl sm:text-5xl md:text-7xl font-bold mb-6 animate-fade-in"
            style={{ animationDelay: '0.1s' }}
            data-testid="text-hero-name"
          >
            <span className="text-foreground">Hi, I'm </span>
            <span className="text-neon-pink neon-text-pink">{profileData.name.split(' ')[0]}</span>
            <span className="text-neon-cyan">.</span>
          </h1>
          
          <p 
            className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-fade-in"
            style={{ animationDelay: '0.2s' }}
            data-testid="text-hero-tagline"
          >
            {profileData.tagline}
          </p>

          <div 
            className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in"
            style={{ animationDelay: '0.3s' }}
          >
            <Link href="/projects">
              <Button size="lg" className="gap-2 font-mono" data-testid="button-view-projects">
                View Projects
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="font-mono" data-testid="button-get-in-touch">
                Get in Touch
              </Button>
            </Link>
          </div>
        </div>

        <button
          onClick={scrollToContent}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-neon-cyan transition-colors animate-bounce"
          aria-label="Scroll down"
          data-testid="button-scroll-down"
        >
          <ChevronDown className="w-8 h-8" />
        </button>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" data-testid="gradient-overlay" />
      </section>

      <section className="py-24 px-4" data-testid="section-features">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8" data-testid="grid-features">
            <div className="p-8 rounded-lg bg-card border border-border/50 gradient-border" data-testid="card-feature-1">
              <div className="w-12 h-12 rounded-lg bg-neon-pink/20 flex items-center justify-center mb-4">
                <span className="text-2xl font-bold text-neon-pink" data-testid="text-feature-number-1">01</span>
              </div>
              <h3 className="font-mono text-xl font-bold text-foreground mb-2" data-testid="text-feature-title-1">Creative Development</h3>
              <p className="text-muted-foreground" data-testid="text-feature-description-1">
                Crafting immersive digital experiences that blend cutting-edge technology with stunning visuals.
              </p>
            </div>

            <div className="p-8 rounded-lg bg-card border border-border/50 gradient-border" data-testid="card-feature-2">
              <div className="w-12 h-12 rounded-lg bg-neon-cyan/20 flex items-center justify-center mb-4">
                <span className="text-2xl font-bold text-neon-cyan" data-testid="text-feature-number-2">02</span>
              </div>
              <h3 className="font-mono text-xl font-bold text-foreground mb-2" data-testid="text-feature-title-2">Full-Stack Expertise</h3>
              <p className="text-muted-foreground" data-testid="text-feature-description-2">
                Building robust applications from database to deployment with modern tools and best practices.
              </p>
            </div>

            <div className="p-8 rounded-lg bg-card border border-border/50 gradient-border" data-testid="card-feature-3">
              <div className="w-12 h-12 rounded-lg bg-neon-lime/20 flex items-center justify-center mb-4">
                <span className="text-2xl font-bold text-neon-lime" data-testid="text-feature-number-3">03</span>
              </div>
              <h3 className="font-mono text-xl font-bold text-foreground mb-2" data-testid="text-feature-title-3">Performance Focused</h3>
              <p className="text-muted-foreground" data-testid="text-feature-description-3">
                Optimizing every aspect of the user experience for speed, accessibility, and delight.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
