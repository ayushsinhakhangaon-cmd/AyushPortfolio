import { profileData, education } from '@/lib/data';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Mail, GraduationCap, Calendar } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 text-center">
          <span className="font-mono text-sm text-neon-cyan tracking-wider uppercase" data-testid="text-about-subtitle">
            Get to know me
          </span>
          <h1 className="font-mono text-4xl md:text-5xl font-bold text-foreground mt-2" data-testid="text-about-title">
            About <span className="text-neon-pink neon-text-pink">Me</span>
          </h1>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <Card className="p-8 bg-card border-border/50" data-testid="card-bio">
              <h2 className="font-mono text-2xl font-bold text-foreground mb-6" data-testid="text-bio-heading">
                Bio
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed" data-testid="text-bio-content">
                {profileData.bio.split('\n\n').map((paragraph, index) => (
                  <p key={index} data-testid={`text-bio-paragraph-${index}`}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 space-y-3">
                <div className="flex items-center gap-3 text-muted-foreground" data-testid="info-location">
                  <MapPin className="w-5 h-5 text-neon-cyan" />
                  <span data-testid="text-location">{profileData.location}</span>
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Mail className="w-5 h-5 text-neon-pink" />
                  <a 
                    href={`mailto:${profileData.email}`}
                    className="hover:text-neon-pink transition-colors"
                    data-testid="link-email"
                  >
                    {profileData.email}
                  </a>
                </div>
              </div>
            </Card>

            <Card className="p-8 bg-card border-border/50" data-testid="card-education">
              <h2 className="font-mono text-2xl font-bold text-foreground mb-6 flex items-center gap-3" data-testid="text-education-heading">
                <GraduationCap className="w-6 h-6 text-neon-lime" />
                Education
              </h2>
              <div className="space-y-6">
                {education.map((edu, index) => (
                  <div 
                    key={edu.id}
                    className={`relative pl-6 ${
                      index !== education.length - 1 ? 'pb-6 border-l border-border/50' : ''
                    }`}
                    data-testid={`education-item-${edu.id}`}
                  >
                    <div className="absolute left-0 top-0 w-3 h-3 rounded-full bg-neon-lime -translate-x-1.5 neon-glow-lime" data-testid={`education-indicator-${edu.id}`} />
                    
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <Badge variant="secondary" className="text-xs" data-testid={`badge-education-date-${edu.id}`}>
                        <Calendar className="w-3 h-3 mr-1" />
                        {edu.startYear} - {edu.current ? 'Present' : edu.endYear}
                      </Badge>
                    </div>
                    
                    <h3 className="font-mono text-lg font-semibold text-foreground" data-testid={`text-education-degree-${edu.id}`}>
                      {edu.degree} in {edu.field}
                    </h3>
                    <p className="text-neon-cyan font-medium" data-testid={`text-education-institution-${edu.id}`}>{edu.institution}</p>
                    {edu.description && (
                      <p className="text-muted-foreground text-sm mt-2" data-testid={`text-education-description-${edu.id}`}>{edu.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div className="space-y-8">
            <Card className="p-8 bg-card border-border/50 overflow-hidden" data-testid="card-what-i-do">
              <h2 className="font-mono text-2xl font-bold text-foreground mb-6" data-testid="text-what-i-do-heading">
                What I Do
              </h2>
              
              <div className="space-y-6">
                <div className="p-4 rounded-lg bg-neon-pink/5 border border-neon-pink/20" data-testid="card-service-frontend">
                  <h3 className="font-mono text-lg font-semibold text-neon-pink mb-2" data-testid="text-service-frontend-title">
                    Frontend Development
                  </h3>
                  <p className="text-muted-foreground text-sm" data-testid="text-service-frontend-description">
                    Creating responsive, accessible, and performant user interfaces with React, 
                    TypeScript, and modern CSS frameworks.
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-neon-cyan/5 border border-neon-cyan/20" data-testid="card-service-backend">
                  <h3 className="font-mono text-lg font-semibold text-neon-cyan mb-2" data-testid="text-service-backend-title">
                    Backend Development
                  </h3>
                  <p className="text-muted-foreground text-sm" data-testid="text-service-backend-description">
                    Building scalable APIs and services with Node.js, PostgreSQL, 
                    and cloud infrastructure.
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-neon-lime/5 border border-neon-lime/20" data-testid="card-service-creative">
                  <h3 className="font-mono text-lg font-semibold text-neon-lime mb-2" data-testid="text-service-creative-title">
                    Creative Coding
                  </h3>
                  <p className="text-muted-foreground text-sm" data-testid="text-service-creative-description">
                    Exploring the intersection of art and technology with WebGL, 
                    Three.js, and generative design.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-8 bg-card border-border/50" data-testid="card-quick-facts">
              <h2 className="font-mono text-2xl font-bold text-foreground mb-6" data-testid="text-quick-facts-heading">
                Quick Facts
              </h2>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 rounded-lg bg-muted/30" data-testid="stat-years">
                  <div className="font-mono text-3xl font-bold text-neon-pink mb-1" data-testid="text-stat-years-value">5+</div>
                  <div className="text-muted-foreground text-sm">Years Experience</div>
                </div>
                <div className="text-center p-4 rounded-lg bg-muted/30" data-testid="stat-projects">
                  <div className="font-mono text-3xl font-bold text-neon-cyan mb-1" data-testid="text-stat-projects-value">50+</div>
                  <div className="text-muted-foreground text-sm">Projects Completed</div>
                </div>
                <div className="text-center p-4 rounded-lg bg-muted/30" data-testid="stat-clients">
                  <div className="font-mono text-3xl font-bold text-neon-lime mb-1" data-testid="text-stat-clients-value">20+</div>
                  <div className="text-muted-foreground text-sm">Happy Clients</div>
                </div>
                <div className="text-center p-4 rounded-lg bg-muted/30" data-testid="stat-code">
                  <div className="font-mono text-3xl font-bold text-chart-4 mb-1" data-testid="text-stat-code-value">10k+</div>
                  <div className="text-muted-foreground text-sm">Lines of Code</div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
