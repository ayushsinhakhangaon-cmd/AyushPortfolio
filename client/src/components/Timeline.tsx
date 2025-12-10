import { useEffect, useState, useRef } from 'react';
import type { Experience } from '@shared/schema';
import { Badge } from '@/components/ui/badge';
import { Briefcase } from 'lucide-react';

interface TimelineProps {
  experiences: Experience[];
}

interface TimelineItemProps {
  experience: Experience;
  index: number;
  isVisible: boolean;
}

function TimelineItem({ experience, index, isVisible }: TimelineItemProps) {
  const isLeft = index % 2 === 0;
  const formatDate = (date: string) => {
    const d = new Date(date);
    return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  return (
    <div 
      className={`relative flex items-center gap-8 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}
      data-testid={`timeline-item-${experience.id}`}
    >
      <div className={`hidden md:block w-[calc(50%-2rem)] ${isLeft ? 'text-right' : 'text-left'}`}>
        <div
          className={`transition-all duration-700 delay-100 ${
            isVisible 
              ? 'opacity-100 translate-x-0' 
              : isLeft 
                ? 'opacity-0 -translate-x-8' 
                : 'opacity-0 translate-x-8'
          }`}
        >
          <div className="p-6 rounded-lg bg-card border border-border/50 gradient-border" data-testid={`timeline-card-${experience.id}`}>
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className="font-mono text-xs text-muted-foreground" data-testid={`text-timeline-date-${experience.id}`}>
                {formatDate(experience.startDate)} - {experience.current ? 'Present' : formatDate(experience.endDate!)}
              </span>
              {experience.current && (
                <Badge variant="default" className="text-xs" data-testid={`badge-timeline-current-${experience.id}`}>
                  Current
                </Badge>
              )}
            </div>
            <h3 className="font-mono text-lg font-bold text-foreground" data-testid={`text-timeline-role-${experience.id}`}>
              {experience.role}
            </h3>
            <p className="text-neon-cyan font-medium mb-3" data-testid={`text-timeline-company-${experience.id}`}>{experience.company}</p>
            <p className="text-muted-foreground text-sm mb-4" data-testid={`text-timeline-description-${experience.id}`}>
              {experience.description}
            </p>
            <div className="flex flex-wrap gap-2" data-testid={`timeline-tech-list-${experience.id}`}>
              {experience.technologies.map((tech, idx) => (
                <Badge key={tech} variant="secondary" className="text-xs" data-testid={`badge-timeline-tech-${experience.id}-${idx}`}>
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex-shrink-0">
        <div 
          className={`w-12 h-12 rounded-full bg-card border-2 border-neon-pink flex items-center justify-center transition-all duration-500 ${
            isVisible ? 'scale-100 neon-glow-pink' : 'scale-0'
          }`}
        >
          <Briefcase className="w-5 h-5 text-neon-pink" />
        </div>
      </div>

      <div className="hidden md:block w-[calc(50%-2rem)]" />

      <div className="md:hidden flex-1">
        <div
          className={`transition-all duration-700 delay-100 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="p-5 rounded-lg bg-card border border-border/50" data-testid={`timeline-card-mobile-${experience.id}`}>
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className="font-mono text-xs text-muted-foreground" data-testid={`text-timeline-date-mobile-${experience.id}`}>
                {formatDate(experience.startDate)} - {experience.current ? 'Present' : formatDate(experience.endDate!)}
              </span>
              {experience.current && (
                <Badge variant="default" className="text-xs" data-testid={`badge-timeline-current-mobile-${experience.id}`}>
                  Current
                </Badge>
              )}
            </div>
            <h3 className="font-mono text-base font-bold text-foreground" data-testid={`text-timeline-role-mobile-${experience.id}`}>
              {experience.role}
            </h3>
            <p className="text-neon-cyan text-sm font-medium mb-2" data-testid={`text-timeline-company-mobile-${experience.id}`}>{experience.company}</p>
            <p className="text-muted-foreground text-sm mb-3" data-testid={`text-timeline-description-mobile-${experience.id}`}>
              {experience.description}
            </p>
            <div className="flex flex-wrap gap-1" data-testid={`timeline-tech-list-mobile-${experience.id}`}>
              {experience.technologies.slice(0, 3).map((tech, idx) => (
                <Badge key={tech} variant="secondary" className="text-xs" data-testid={`badge-timeline-tech-mobile-${experience.id}-${idx}`}>
                  {tech}
                </Badge>
              ))}
              {experience.technologies.length > 3 && (
                <Badge variant="outline" className="text-xs" data-testid={`badge-timeline-more-${experience.id}`}>
                  +{experience.technologies.length - 3}
                </Badge>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Timeline({ experiences }: TimelineProps) {
  const [visibleItems, setVisibleItems] = useState<Set<number>>(new Set());
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index') || '0', 10);
            setVisibleItems((prev) => new Set([...prev, index]));
          }
        });
      },
      { threshold: 0.2, rootMargin: '0px 0px -50px 0px' }
    );

    const items = timelineRef.current?.querySelectorAll('[data-index]');
    items?.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={timelineRef} className="relative">
      <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-neon-pink via-neon-cyan to-neon-lime opacity-30" />
      
      <div className="space-y-12">
        {experiences.map((experience, index) => (
          <div key={experience.id} data-index={index}>
            <TimelineItem
              experience={experience}
              index={index}
              isVisible={visibleItems.has(index)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
