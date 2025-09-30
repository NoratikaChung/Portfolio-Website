import React from 'react';
import type { Project } from '../types';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <div className="bg-secondary rounded-lg overflow-hidden border border-border-color group transition-all duration-300 hover:border-accent hover:shadow-2xl hover:shadow-accent/10 transform hover:-translate-y-2 dark:bg-[#161B22] dark:border-[#30363D] dark:hover:border-[#58A6FF] dark:hover:shadow-[#58A6FF]/10">
      <a href={project.projectUrl} target="_blank" rel="noopener noreferrer">
        <div className="relative overflow-hidden">
            <img 
                src={project.mediaUrl} 
                alt={project.title} 
                className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-10 dark:bg-opacity-40 dark:group-hover:bg-opacity-20 transition-all duration-300"></div>
        </div>
        <div className="p-6">
          <h3 className="text-xl font-bold mb-2 text-text-primary dark:text-[#C9D1D9]">{project.title}</h3>
          <p className="text-text-secondary mb-4 dark:text-[#8B949E]">{project.description}</p>
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags.map(tag => (
              <span key={tag} className="text-xs font-semibold bg-primary text-accent px-2.5 py-1 rounded-full border border-accent/30 dark:bg-[#0D1117] dark:text-[#58A6FF] dark:border-[#58A6FF]/30">
                {tag}
              </span>
            ))}
          </div>
          <div className="mt-4 flex items-center text-accent font-semibold dark:text-[#58A6FF]">
            View Project
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </div>
        </div>
      </a>
    </div>
  );
};

export default ProjectCard;