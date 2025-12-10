import { experiences } from '@/lib/data';
import Timeline from '@/components/Timeline';

export default function Experience() {
  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-16 text-center">
          <span className="font-mono text-sm text-neon-cyan tracking-wider uppercase" data-testid="text-experience-subtitle">
            My Journey
          </span>
          <h1 className="font-mono text-4xl md:text-5xl font-bold text-foreground mt-2" data-testid="text-experience-title">
            Work <span className="text-neon-pink neon-text-pink">Experience</span>
          </h1>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto" data-testid="text-experience-description">
            A timeline of my professional journey, from early beginnings to current endeavors.
          </p>
        </div>

        <Timeline experiences={experiences} />

        <div className="mt-20 p-8 rounded-lg bg-card border border-border/50 text-center gradient-border" data-testid="card-cta-opportunities">
          <h2 className="font-mono text-2xl font-bold text-foreground mb-4" data-testid="text-cta-title">
            Ready for New Opportunities
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-6" data-testid="text-cta-description">
            I'm always excited to collaborate on innovative projects and explore new challenges. 
            Let's build something amazing together.
          </p>
          <div className="flex justify-center gap-4">
            <a 
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-mono text-sm font-medium hover:opacity-90 transition-opacity"
              data-testid="link-contact-cta"
            >
              Get in Touch
            </a>
            <a 
              href="/projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-secondary text-secondary-foreground font-mono text-sm font-medium hover:opacity-90 transition-opacity"
              data-testid="link-projects-cta"
            >
              View Projects
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
