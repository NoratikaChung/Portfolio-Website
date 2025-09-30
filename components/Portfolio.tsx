
import React from 'react';
import ProjectCard from './ProjectCard';
import { PROJECTS } from '../constants';

const Portfolio: React.FC = () => {
  return (
    <section id="projects" className="py-20 animate-fade-in-up" style={{ animationDelay: '400ms', opacity: 0 }}>
      <h2 className="text-4xl font-bold text-center mb-12">My Work</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PROJECTS.map(project => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
