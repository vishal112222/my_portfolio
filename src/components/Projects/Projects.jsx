import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Sparkles, FolderGit2, Activity, ShieldCheck, Eye } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import GlowCard from '../UI/GlowCard';
import ProjectModal from './ProjectModal';
import { PROJECTS } from '../../constants/portfolioData';

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeModalProject, setActiveModalProject] = useState(null);

  const categories = ['All', 'Healthcare / Enterprise', 'AI & Full Stack', 'Full Stack', 'Realtime'];

  const filteredProjects = selectedCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="py-24 relative bg-grid-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-cyanAccent/30 text-cyanAccent text-xs font-semibold uppercase tracking-widest"
          >
            <FolderGit2 className="w-3.5 h-3.5" />
            Featured Work
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold font-heading text-slate-100"
          >
            Featured <span className="text-gradient-primary">Projects</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 max-w-2xl mx-auto text-base"
          >
            Selection of enterprise healthcare solutions, AI-powered learning engines, and full-stack web applications.
          </motion.p>
        </div>

        {/* Filter Categories */}
        <div className="flex flex-wrap justify-center items-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-electricBlue to-cyanAccent text-slate-950 font-bold shadow-[0_0_15px_rgba(6,182,212,0.4)]'
                  : 'glass-panel border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
            >
              <GlowCard
                glowColor={project.category.includes('Healthcare') ? 'rgba(6, 182, 212, 0.25)' : 'rgba(59, 130, 246, 0.2)'}
                className="p-6 bg-slate-900/90 border border-slate-800 hover:border-cyanAccent/50 transition-all duration-300 group flex flex-col justify-between h-full"
              >
                <div>
                  {/* Top Image / Graphic Placeholder Card */}
                  <div
                    onClick={() => setActiveModalProject(project)}
                    className="relative w-full h-52 rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden mb-6 group-hover:border-cyanAccent/40 transition-colors cursor-pointer flex flex-col items-center justify-center p-6 text-center"
                  >
                    <div className="absolute inset-0 bg-gradient-to-tr from-electricBlue/10 via-transparent to-purpleAccent/10 opacity-70 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute inset-0 bg-grid-pattern opacity-30" />

                    {/* Central Icon Representation */}
                    <div className="relative z-10 p-4 rounded-2xl bg-slate-900/80 border border-slate-700/80 group-hover:border-cyanAccent group-hover:scale-105 transition-all duration-300 shadow-lg">
                      <Activity className="w-8 h-8 text-cyanAccent mx-auto mb-1 group-hover:rotate-12 transition-transform" />
                      <div className="text-xs font-mono text-slate-300 font-semibold">{project.badge}</div>
                    </div>

                    {/* View Details Hover Overlay */}
                    <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-cyanAccent font-semibold text-sm">
                      <Eye className="w-5 h-5" />
                      <span>Click to Explore Details</span>
                    </div>
                  </div>

                  {/* Badges & Category */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-mono font-semibold text-cyanAccent bg-cyanAccent/10 px-3 py-1 rounded-full border border-cyanAccent/20">
                      {project.category}
                    </span>
                    {project.badge && (
                      <span className="text-xs font-semibold text-purple-300 bg-purpleAccent/20 px-3 py-1 rounded-full border border-purpleAccent/30 flex items-center gap-1">
                        <Sparkles className="w-3 h-3" />
                        {project.badge}
                      </span>
                    )}
                  </div>

                  {/* Title & Subtitle */}
                  <h3
                    onClick={() => setActiveModalProject(project)}
                    className="text-2xl font-bold font-heading text-slate-100 group-hover:text-cyanAccent transition-colors cursor-pointer mb-1"
                  >
                    {project.title}
                  </h3>
                  <p className="text-xs font-mono text-slate-400 mb-3">{project.subtitle}</p>

                  {/* Description */}
                  <p className="text-slate-300 text-sm leading-relaxed mb-6 line-clamp-3">
                    {project.description}
                  </p>
                </div>

                {/* Bottom Tech & Action Links */}
                <div className="space-y-4 pt-4 border-t border-slate-800/80">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-md bg-slate-950 text-slate-300 border border-slate-800 text-[11px] font-mono font-medium"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3 pt-2">
                    <button
                      onClick={() => setActiveModalProject(project)}
                      className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl glass-panel border border-slate-700 hover:border-cyanAccent/60 text-slate-200 font-semibold text-xs transition-colors"
                    >
                      <Eye className="w-4 h-4 text-cyanAccent" />
                      Details
                    </button>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-xl glass-panel border border-slate-700 hover:border-slate-600 text-slate-300 hover:text-white transition-colors"
                      aria-label="GitHub Repository"
                    >
                      <FaGithub className="w-4 h-4" />
                    </a>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-xl bg-gradient-to-r from-electricBlue to-cyanAccent text-slate-950 font-bold hover:scale-105 transition-all shadow-md"
                      aria-label="Live Demo"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </GlowCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Modal */}
      {activeModalProject && (
        <ProjectModal project={activeModalProject} onClose={() => setActiveModalProject(null)} />
      )}
    </section>
  );
}
