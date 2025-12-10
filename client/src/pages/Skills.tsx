import { useState } from 'react';
import { skills, skillCategories } from '@/lib/data';
import SkillChart from '@/components/SkillChart';
import { Button } from '@/components/ui/button';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredSkills = activeCategory === 'All'
    ? skills
    : skills.filter(skill => skill.category === activeCategory);

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 text-center">
          <span className="font-mono text-sm text-neon-cyan tracking-wider uppercase" data-testid="text-skills-subtitle">
            What I work with
          </span>
          <h1 className="font-mono text-4xl md:text-5xl font-bold text-foreground mt-2" data-testid="text-skills-title">
            Skills & <span className="text-neon-pink neon-text-pink">Technologies</span>
          </h1>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto" data-testid="text-skills-description">
            A comprehensive overview of the tools and technologies I use to bring ideas to life.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {skillCategories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? 'default' : 'secondary'}
              size="sm"
              onClick={() => setActiveCategory(category)}
              className="font-mono text-sm toggle-elevate"
              data-testid={`button-filter-${category.toLowerCase()}`}
            >
              {category}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {filteredSkills.map((skill, index) => (
            <SkillChart
              key={skill.id}
              skill={skill}
              delay={index * 50}
            />
          ))}
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <div className="p-6 rounded-lg bg-card border border-border/50 text-center" data-testid="card-summary-frontend">
            <div className="w-16 h-16 mx-auto rounded-full bg-neon-pink/10 flex items-center justify-center mb-4">
              <span className="font-mono text-2xl font-bold text-neon-pink" data-testid="text-summary-frontend-value">90%</span>
            </div>
            <h3 className="font-mono text-lg font-semibold text-foreground mb-2" data-testid="text-summary-frontend-title">Frontend</h3>
            <p className="text-muted-foreground text-sm" data-testid="text-summary-frontend-description">
              Expert-level proficiency in React ecosystem, TypeScript, and modern CSS
            </p>
          </div>

          <div className="p-6 rounded-lg bg-card border border-border/50 text-center" data-testid="card-summary-backend">
            <div className="w-16 h-16 mx-auto rounded-full bg-neon-cyan/10 flex items-center justify-center mb-4">
              <span className="font-mono text-2xl font-bold text-neon-cyan" data-testid="text-summary-backend-value">85%</span>
            </div>
            <h3 className="font-mono text-lg font-semibold text-foreground mb-2" data-testid="text-summary-backend-title">Backend</h3>
            <p className="text-muted-foreground text-sm" data-testid="text-summary-backend-description">
              Strong experience with Node.js, databases, and cloud services
            </p>
          </div>

          <div className="p-6 rounded-lg bg-card border border-border/50 text-center" data-testid="card-summary-devops">
            <div className="w-16 h-16 mx-auto rounded-full bg-neon-lime/10 flex items-center justify-center mb-4">
              <span className="font-mono text-2xl font-bold text-neon-lime" data-testid="text-summary-devops-value">75%</span>
            </div>
            <h3 className="font-mono text-lg font-semibold text-foreground mb-2" data-testid="text-summary-devops-title">DevOps</h3>
            <p className="text-muted-foreground text-sm" data-testid="text-summary-devops-description">
              Solid foundation in Docker, CI/CD, and cloud infrastructure
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
