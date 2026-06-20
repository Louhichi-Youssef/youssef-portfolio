import React from 'react';
import { motion } from 'framer-motion';
import { PROJECTS } from '../constants';
import { HiExternalLink, HiCode } from 'react-icons/hi';

const Projects = () => {
  return (
    <section id="projects" className="section-container">
      <div className="text-center mb-16">
        <h2 className="section-title">Featured Projects</h2>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mt-4">
          A showcase of my diverse projects spanning web & software development, AI integration, data analytics, professional trading, and video content creation.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {PROJECTS.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="group rounded-2xl overflow-hidden bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-xl transition-all duration-300"
          >
            {/* Project Image */}
            <div className="relative h-64 overflow-hidden bg-slate-100 dark:bg-slate-700">
              <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-transparent transition-colors z-10"></div>
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Project Content */}
            <div className="p-8">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white font-outfit mb-3 group-hover:text-green-500 transition-colors">
                {project.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed h-20">
                {project.description}
              </p>

              <div className="mb-6">
                <h4 className="text-sm font-semibold text-slate-900 dark:text-white mb-3 uppercase tracking-wider">
                  Technologies
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, i) => (
                    <span 
                      key={i}
                      className="px-3 py-1 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 rounded-full text-xs font-medium border border-green-200 dark:border-green-800/50"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-4 pt-4 border-t border-slate-100 dark:border-slate-700">
                <a href="#" className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-green-600 dark:hover:text-green-400 transition-colors font-medium">
                  <HiCode className="w-5 h-5" /> Code
                </a>
                <a href="#" className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-green-600 dark:hover:text-green-400 transition-colors font-medium">
                  <HiExternalLink className="w-5 h-5" /> Live Demo
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
