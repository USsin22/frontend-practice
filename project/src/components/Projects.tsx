import React from 'react';
import { ExternalLink, Github } from 'lucide-react';

export const Projects: React.FC = () => {
  const projects = [
    {
      title: 'E-commerce Platform',
      description: 'A full-featured e-commerce platform with product management, cart functionality, payment integration, and user authentication.',
      imageUrl: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      demoLink: '/#',
      githubLink: 'https://github.com/yassinebenhadi',
      technologies: ['HTML', 'CSS', 'JavaScript']
    },
    {
      title: 'Task Management App',
      description: 'A Kanban-style task management application with drag-and-drop functionality, team collaboration, and real-time updates.',
      imageUrl: 'https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      demoLink: '/#',
      githubLink: 'https://github.com/yassinebenhadi',
      technologies: ['HTML', 'CSS', 'JavaScript', 'Tailwind', 'PHP', 'MySQL']
    },
    {
      title: 'Weather Forecast App',
      description: 'A weather application with location-based forecasts, interactive maps, historical data, and customizable alerts.',
      imageUrl: 'https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      demoLink: '/#',
      githubLink: 'https://github.com/yassinebenhadi',
      technologies: ['HTML', 'CSS', 'JavaScript', 'Tailwind', 'PHP', 'MySQL']
    }
  ];

  return (
    <section id="projects" className="min-h-screen bg-blur py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-white mb-4 text-center">My Projects</h2>
        <p className="text-gray-400 mb-12 text-center max-w-2xl mx-auto">
          Discover my latest work and personal projects that showcase my skills and expertise in web development
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="bg-black backdrop-blur-sm rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 project-card border border-gray-700" 
              data-aos="fade-up" 
              data-aos-delay={200 + (index * 100)}
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-110"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-gray-400 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <span key={techIndex} className="bg-gray-800 text-gray-300 text-xs px-2 py-1 rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3">
                  <a 
                    href={project.demoLink} 
                    className="text-[var(--color-tertiary)] hover:text-[var(--color-tertiary)]/80 font-medium flex items-center"
                  >
                    <ExternalLink className="mr-1 h-4 w-4" /> Live Demo
                  </a>
                  <a 
                    href={project.githubLink} 
                    className="text-gray-300 hover:text-gray-500 font-medium flex items-center"
                  >
                    <Github className="mr-1 h-4 w-4" /> GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12" data-aos="fade-up" data-aos-delay="500">
          <a 
            href="/#projects" 
            className="inline-flex items-center gap-2 bg-gray-800 hover:bg-gray-700 text-white font-medium px-6 py-3 rounded-lg border border-gray-700 transition-colors whitespace-nowrap"
          >
            View All Projects <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};