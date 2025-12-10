import { useEffect, useState, useRef } from 'react';
import type { Skill } from '@shared/schema';

interface SkillChartProps {
  skill: Skill;
  delay?: number;
}

const colorMap: Record<string, string> = {
  Frontend: 'var(--neon-pink)',
  Backend: 'var(--neon-cyan)',
  DevOps: 'var(--neon-lime)',
  Tools: 'var(--chart-4)',
  Design: 'var(--chart-5)',
};

export default function SkillChart({ skill, delay = 0 }: SkillChartProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        setProgress(skill.proficiency);
      }, delay);
      return () => clearTimeout(timer);
    }
  }, [isVisible, skill.proficiency, delay]);

  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;
  const color = colorMap[skill.category] || 'var(--neon-pink)';

  return (
    <div
      ref={elementRef}
      className="flex flex-col items-center p-4 rounded-lg bg-card/50 border border-border/30 hover:border-border/60 transition-all duration-300 gradient-border"
      data-testid={`skill-chart-${skill.id}`}
    >
      <div className="relative w-24 h-24">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="hsl(var(--border))"
            strokeWidth="6"
          />
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke={`hsl(${color})`}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-1000 ease-out"
            style={{
              filter: `drop-shadow(0 0 6px hsl(${color} / 0.5))`,
            }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-mono text-lg font-bold text-foreground" data-testid={`text-skill-progress-${skill.id}`}>
            {Math.round(progress)}%
          </span>
        </div>
      </div>
      <h3 className="mt-3 font-mono text-sm font-semibold text-foreground text-center" data-testid={`text-skill-name-${skill.id}`}>
        {skill.name}
      </h3>
      <span 
        className="mt-1 text-xs px-2 py-0.5 rounded-full"
        style={{ 
          backgroundColor: `hsl(${color} / 0.15)`,
          color: `hsl(${color})`,
        }}
        data-testid={`badge-skill-category-${skill.id}`}
      >
        {skill.category}
      </span>
    </div>
  );
}
