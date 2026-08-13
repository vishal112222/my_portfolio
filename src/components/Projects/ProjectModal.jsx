import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, CheckCircle2, Sparkles, Layers, Activity } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-3xl glass-panel bg-slate-900/95 border border-cyanAccent/40 rounded-3xl p-6 sm:p-8 shadow-[0_0_50px_rgba(6,182,212,0.25)] z-10 max-h-[90vh] overflow-y-auto"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors focus:outline-none"
            aria-label="Close Project Modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Badge & Category */}
          <div className="flex items-center gap-3 mb-3">
            <span className="px-3 py-1 rounded-full bg-cyanAccent/10 text-cyanAccent border border-cyanAccent/30 text-xs font-semibold uppercase tracking-wider">
              {project.category}
            </span>
            {project.badge && (
              <span className="px-3 py-1 rounded-full bg-purpleAccent/20 text-purple-300 border border-purpleAccent/40 text-xs font-semibold flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                {project.badge}
              </span>
            )}
          </div>

          {/* Title & Subtitle */}
          <h2 className="text-2xl sm:text-3xl font-bold font-heading text-slate-100 mb-1">
            {project.title}
          </h2>
          <p className="text-sm font-mono text-cyanAccent mb-6">{project.subtitle}</p>

          {/* Banner Graphic Placeholder */}
          <div className="relative w-full h-48 sm:h-64 rounded-2xl bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 border border-slate-800 overflow-hidden mb-6 flex flex-col items-center justify-center p-6 text-center">
            <div className="absolute inset-0 bg-grid-pattern opacity-40" />
            <div className="relative z-10 p-4 rounded-2xl bg-slate-900/80 border border-cyanAccent/30 shadow-xl max-w-md">
              <Activity className="w-10 h-10 text-cyanAccent mx-auto mb-2 animate-pulse" />
              <div className="font-heading font-bold text-slate-200 text-lg">{project.title}</div>
              <div className="text-xs text-slate-400 mt-1">Interactive Application Prototype & Architectural Showcase</div>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-4 mb-6">
            <h3 className="text-sm font-semibold uppercase text-slate-400 tracking-wider">Overview</h3>
            <p className="text-slate-300 text-base leading-relaxed">{project.description}</p>
          </div>

          {/* Key Features */}
          <div className="space-y-3 mb-6">
            <h3 className="text-sm font-semibold uppercase text-slate-400 tracking-wider">Architectural Highlights</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.features.map((feature, fIdx) => (
                <div key={fIdx} className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-cyanAccent shrink-0 mt-0.5" />
                  <span className="text-xs text-slate-300 leading-snug">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <div className="space-y-3 mb-8">
            <h3 className="text-sm font-semibold uppercase text-slate-400 tracking-wider">Tech Stack</h3>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1.5 rounded-lg bg-slate-950 text-cyanAccent border border-cyanAccent/30 text-xs font-mono font-medium"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Action Links */}
          <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-slate-800">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-w-[140px] flex items-center justify-center gap-2 py-3 rounded-xl glass-panel border border-slate-700 hover:border-cyanAccent/50 text-slate-200 font-semibold text-sm hover:text-white transition-all shadow-md"
            >
              <FaGithub className="w-4 h-4" />
              Source Code
            </a>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-w-[140px] flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-electricBlue to-cyanAccent text-slate-950 font-bold text-sm shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:scale-105 transition-all"
            >
              <ExternalLink className="w-4 h-4" />
              Live Demo
            </a>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
