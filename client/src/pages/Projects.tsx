import { useState } from 'react';
import { projects, projectCategories } from '@/lib/data';
import ProjectCard from '@/components/ProjectCard';
import { Button } from '@/components/ui/button';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter(project => project.category === activeCategory);

  const featuredProjects = filteredProjects.filter(p => p.featured);
  const otherProjects = filteredProjects.filter(p => !p.featured);

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 text-center">
          <span className="font-mono text-sm text-neon-cyan tracking-wider uppercase" data-testid="text-projects-subtitle">
            My Work
          </span>
          <h1 className="font-mono text-4xl md:text-5xl font-bold text-foreground mt-2" data-testid="text-projects-title">
            Featured <span className="text-neon-pink neon-text-pink">Projects</span>
          </h1>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto" data-testid="text-projects-description">
            A selection of projects that showcase my skills and passion for creating 
            exceptional digital experiences.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {projectCategories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? 'default' : 'secondary'}
              size="sm"
              onClick={() => setActiveCategory(category)}
              className="font-mono text-sm"
              data-testid={`button-filter-${category.toLowerCase().replace('-', '')}`}
            >
              {category}
            </Button>
          ))}
        </div>

        {featuredProjects.length > 0 && (
          <div className="mb-12" data-testid="section-featured-projects">
            <h2 className="font-mono text-lg text-muted-foreground mb-6 flex items-center gap-2" data-testid="text-featured-heading">
              <span className="w-2 h-2 rounded-full bg-neon-pink animate-pulse" />
              Featured
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="grid-featured-projects">
              {featuredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        )}

        {otherProjects.length > 0 && (
          <div data-testid="section-other-projects">
            <h2 className="font-mono text-lg text-muted-foreground mb-6 flex items-center gap-2" data-testid="text-other-heading">
              <span className="w-2 h-2 rounded-full bg-neon-cyan" />
              Other Projects
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="grid-other-projects">
              {otherProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        )}

        {filteredProjects.length === 0 && (
          <div className="text-center py-16" data-testid="text-no-projects">
            <p className="text-muted-foreground font-mono">
              No projects found in this category.
            </p>
          </div>
        )}

        <div className="mt-16 text-center">
          <p className="text-muted-foreground mb-4">
            Interested in collaborating on a project?
          </p>
          <a 
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-mono text-sm font-medium hover:opacity-90 transition-opacity neon-glow-pink"
            data-testid="link-contact-projects"
          >
            Let's Talk
          </a>
        </div>
      </div>
    </div>
  );
}
