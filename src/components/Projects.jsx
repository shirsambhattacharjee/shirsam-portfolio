import React, { useState } from 'react';
import { 
  ExternalLink, 
  Github, 
  Eye, 
  ArrowUpRight 
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData.js';
import { ProjectModal } from './ProjectModal.jsx';

export const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeModalProject, setActiveModalProject] = useState(null);

  const categories = ['All', 'Web Dev', 'AI Projects', 'React', 'Learning'];

  const filteredProjects = selectedCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter((p) => p.categories.includes(selectedCategory));

  return (
    <section id="projects" className="py-16 sm:py-20 border-t border-slate-200 dark:border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 sm:mb-12 gap-5">
          <div className="text-left">
            <div className="flex items-center gap-2 text-xs font-mono font-semibold tracking-wider text-cyan-600 dark:text-cyan-400 uppercase">
              <span>03</span>
              <span className="text-slate-400">/</span>
              <span>Portfolio Showcase</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-2 tracking-tight">
              Featured Engineering Projects
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base max-w-xl mt-2">
              Production web apps, civic-tech portals, computer vision systems, and LLM developer tools built with modern tech.
            </p>
          </div>

          {/* Filterable Tabs (Wraps cleanly on mobile, inline on desktop) */}
          <div className="w-full lg:w-auto flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-100 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              const count = cat === 'All' 
                ? PROJECTS.length 
                : PROJECTS.filter((p) => p.categories.includes(cat)).length;

              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-2.5 sm:px-3 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
                    isSelected
                      ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm ring-1 ring-slate-200 dark:ring-slate-700'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <span>{cat}</span>
                  <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full ${
                    isSelected 
                      ? 'bg-cyan-100 dark:bg-cyan-950 text-cyan-700 dark:text-cyan-300' 
                      : 'bg-slate-200 dark:bg-slate-800 text-slate-500'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col rounded-2xl sm:rounded-3xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-xl hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-300 text-left"
            >
              {/* Thumbnail Container */}
              <div className="relative aspect-video w-full overflow-hidden bg-slate-950">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    e.currentTarget.src = '/assets/img/portfolio/portfolio-1.webp';
                  }}
                />
                
                {/* Subtle top/bottom overlays */}
                <div className="absolute inset-0 bg-linear-to-t from-slate-950/85 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

                {/* Quick Action Overlay */}
                <div className="absolute top-3 right-3 flex items-center gap-2">
                  <button
                    onClick={() => setActiveModalProject(project)}
                    className="p-2 rounded-xl bg-slate-950/75 hover:bg-slate-900 text-white backdrop-blur-md border border-white/10 transition-colors shadow-lg cursor-pointer"
                    title="View Architecture Details"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <a
                    href={project.liveDemo}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-xl bg-cyan-600/90 hover:bg-cyan-500 text-white backdrop-blur-md transition-colors shadow-lg"
                    title="Open Live Demo"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>

                {/* Categories overlaid on image */}
                <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center gap-1.5 text-[11px] font-mono text-cyan-300">
                  <span>{project.categories.join(' · ')}</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-4 sm:p-6 flex flex-col flex-1 justify-between space-y-4">
                <div>
                  {/* Title & Tagline */}
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors leading-snug">
                    {project.title}
                  </h3>
                  
                  <p className="text-xs text-cyan-600 dark:text-cyan-400 font-medium mt-1">
                    {project.tagline}
                  </p>

                  {/* Summary */}
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-3 line-clamp-3 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech Stack Badge Row */}
                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {project.techStack.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Action Footer */}
                <div className="pt-2.5 flex items-center justify-between gap-2 border-t border-slate-100 dark:border-slate-800/80">
                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>

                    <span className="text-slate-300 dark:text-slate-700">·</span>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>Code</span>
                    </a>
                  </div>

                  <button
                    onClick={() => setActiveModalProject(project)}
                    className="text-xs text-slate-500 hover:text-cyan-600 dark:hover:text-cyan-400 font-medium transition-colors cursor-pointer shrink-0"
                  >
                    Deep Dive →
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>

      {/* Deep-Dive Project Modal */}
      <ProjectModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </section>
  );
};