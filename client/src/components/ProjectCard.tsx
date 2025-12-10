import { useState, useRef } from 'react';
import type { Project } from '@shared/schema';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink, Github, Layers } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;
    
    setTransform({ rotateX, rotateY });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTransform({ rotateX: 0, rotateY: 0 });
  };

  const categoryColors: Record<string, string> = {
    'Full-Stack': 'var(--neon-pink)',
    'Data': 'var(--neon-cyan)',
    'Creative': 'var(--neon-lime)',
  };

  const color = categoryColors[project.category] || 'var(--neon-pink)';

  return (
    <>
      <div
        ref={cardRef}
        className="group relative rounded-lg bg-card border border-border/50 overflow-visible cursor-pointer"
        style={{
          transform: `perspective(1000px) rotateX(${transform.rotateX}deg) rotateY(${transform.rotateY}deg)`,
          transition: isHovered ? 'transform 0.1s ease-out' : 'transform 0.3s ease-out',
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={() => setIsOpen(true)}
        data-testid={`project-card-${project.id}`}
      >
        <div 
          className={`absolute inset-0 rounded-lg transition-opacity duration-300 pointer-events-none ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            background: `linear-gradient(135deg, hsl(${color} / 0.1), transparent)`,
            boxShadow: `0 0 30px hsl(${color} / 0.2), 0 0 60px hsl(${color} / 0.1)`,
          }}
        />

        <div className="relative p-6">
          <div className="flex items-start justify-between mb-4 gap-3">
            <div 
              className="p-3 rounded-lg"
              style={{ backgroundColor: `hsl(${color} / 0.15)` }}
            >
              <Layers className="w-6 h-6" style={{ color: `hsl(${color})` }} />
            </div>
            <Badge 
              className="text-xs shrink-0"
              style={{ 
                backgroundColor: `hsl(${color} / 0.15)`,
                color: `hsl(${color})`,
                border: 'none',
              }}
              data-testid={`badge-project-category-${project.id}`}
            >
              {project.category}
            </Badge>
          </div>

          <h3 className="font-mono text-lg font-bold text-foreground mb-2 group-hover:text-neon-pink transition-colors" data-testid={`text-project-title-${project.id}`}>
            {project.title}
          </h3>
          
          <p className="text-muted-foreground text-sm mb-4 line-clamp-2" data-testid={`text-project-description-${project.id}`}>
            {project.description}
          </p>

          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.technologies.slice(0, 4).map((tech) => (
              <Badge key={tech} variant="secondary" className="text-xs">
                {tech}
              </Badge>
            ))}
            {project.technologies.length > 4 && (
              <Badge variant="outline" className="text-xs">
                +{project.technologies.length - 4}
              </Badge>
            )}
          </div>

          <div 
            className={`flex gap-2 transition-all duration-300 ${
              isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
            }`}
            style={{ visibility: isHovered ? 'visible' : 'hidden' }}
          >
            {project.liveUrl && (
              <Button
                size="sm"
                variant="default"
                className="text-xs gap-1.5"
                onClick={(e) => {
                  e.stopPropagation();
                  window.open(project.liveUrl, '_blank');
                }}
                data-testid={`button-project-live-${project.id}`}
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Live Demo
              </Button>
            )}
            {project.githubUrl && (
              <Button
                size="sm"
                variant="secondary"
                className="text-xs gap-1.5"
                onClick={(e) => {
                  e.stopPropagation();
                  window.open(project.githubUrl, '_blank');
                }}
                data-testid={`button-project-github-${project.id}`}
              >
                <Github className="w-3.5 h-3.5" />
                Code
              </Button>
            )}
          </div>
        </div>

        {project.featured && (
          <div 
            className="absolute -top-2 -right-2 px-2 py-0.5 rounded-full text-xs font-mono font-bold"
            style={{
              backgroundColor: `hsl(${color})`,
              color: 'white',
              boxShadow: `0 0 15px hsl(${color} / 0.5)`,
            }}
          >
            Featured
          </div>
        )}
      </div>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-2xl bg-card border-border/50">
          <DialogHeader>
            <div className="flex items-center gap-3 mb-2">
              <div 
                className="p-2 rounded-lg"
                style={{ backgroundColor: `hsl(${color} / 0.15)` }}
              >
                <Layers className="w-5 h-5" style={{ color: `hsl(${color})` }} />
              </div>
              <Badge 
                className="text-xs"
                style={{ 
                  backgroundColor: `hsl(${color} / 0.15)`,
                  color: `hsl(${color})`,
                  border: 'none',
                }}
              >
                {project.category}
              </Badge>
            </div>
            <DialogTitle className="font-mono text-2xl">{project.title}</DialogTitle>
            <DialogDescription className="text-muted-foreground">
              {project.longDescription || project.description}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 mt-4">
            <div>
              <h4 className="font-mono text-sm font-semibold text-foreground mb-2">
                Technologies
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <Badge key={tech} variant="secondary">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              {project.liveUrl && (
                <Button
                  className="gap-2"
                  onClick={() => window.open(project.liveUrl, '_blank')}
                  data-testid={`button-dialog-live-${project.id}`}
                >
                  <ExternalLink className="w-4 h-4" />
                  View Live Demo
                </Button>
              )}
              {project.githubUrl && (
                <Button
                  variant="secondary"
                  className="gap-2"
                  onClick={() => window.open(project.githubUrl, '_blank')}
                  data-testid={`button-dialog-github-${project.id}`}
                >
                  <Github className="w-4 h-4" />
                  View Source Code
                </Button>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
