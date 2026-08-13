import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, Sparkles, Building2, Activity } from 'lucide-react';
import GlowCard from '../UI/GlowCard';
import { EXPERIENCES } from '../../constants/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-cyanAccent/30 text-cyanAccent text-xs font-semibold uppercase tracking-widest"
          >
            <Briefcase className="w-3.5 h-3.5" />
            Career Journey
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold font-heading text-slate-100"
          >
            Professional <span className="text-gradient-primary">Experience</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 max-w-2xl mx-auto text-base"
          >
            Hands-on work history delivering production software, enterprise medical imaging applications, and scalable backend services.
          </motion.p>
        </div>

        {/* Vertical Animated Timeline */}
        <div className="relative border-l-2 border-slate-800 ml-4 md:ml-32 space-y-12">
          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="relative pl-8 md:pl-12 group"
            >
              {/* Timeline Node Dot */}
              <div
                className={`absolute -left-[17px] top-1.5 w-8 h-8 rounded-full border-4 border-[#050816] flex items-center justify-center transition-all duration-300 ${
                  exp.isCurrent
                    ? 'bg-emeraldSuccess shadow-[0_0_15px_#10B981]'
                    : exp.isFeaturedHighlight
                    ? 'bg-cyanAccent shadow-[0_0_20px_#06B6D4]'
                    : 'bg-electricBlue group-hover:scale-125 shadow-[0_0_10px_#3B82F6]'
                }`}
              >
                <div className="w-2 h-2 rounded-full bg-slate-950" />
              </div>

              {/* Date Badge on Desktop Left */}
              <div className="hidden md:block absolute -left-36 top-1 text-right w-28">
                <span className="text-xs font-bold font-mono text-cyanAccent bg-cyanAccent/10 px-2.5 py-1 rounded-md border border-cyanAccent/20 inline-block">
                  {exp.period}
                </span>
                {exp.isCurrent && (
                  <span className="block text-[10px] font-semibold text-emeraldSuccess uppercase tracking-wider mt-1">
                    Present Role
                  </span>
                )}
              </div>

              {/* Main Card */}
              <GlowCard
                glowColor={exp.isFeaturedHighlight ? 'rgba(6, 182, 212, 0.2)' : 'rgba(59, 130, 246, 0.12)'}
                className={`p-6 bg-slate-900/90 border transition-all duration-300 ${
                  exp.isFeaturedHighlight
                    ? 'border-cyanAccent/40 shadow-[0_0_30px_rgba(6,182,212,0.15)] ring-1 ring-cyanAccent/30'
                    : 'border-slate-800 hover:border-slate-700'
                }`}
              >
                {/* Highlight Badge if Enterprise Project */}
                {exp.isFeaturedHighlight && (
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-cyanAccent/20 to-purpleAccent/20 border border-cyanAccent/40 text-cyanAccent text-xs font-semibold mb-4">
                    <Activity className="w-3.5 h-3.5 animate-pulse" />
                    <span>{exp.highlightBadge}</span>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-xl font-bold font-heading text-slate-100 flex items-center gap-2">
                      <span>{exp.role}</span>
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-slate-400 font-medium mt-1">
                      <Building2 className="w-4 h-4 text-cyanAccent" />
                      <span className="text-slate-300 font-semibold">{exp.company}</span>
                    </div>
                  </div>

                  {/* Mobile Period Badge */}
                  <div className="md:hidden flex items-center gap-1.5 text-xs font-mono text-cyanAccent bg-slate-950 px-3 py-1 rounded-lg border border-slate-800 w-fit">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                {/* Bullets */}
                <ul className="space-y-2.5 mb-6">
                  {exp.highlights.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-cyanAccent shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Badges */}
                <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-800/80">
                  {exp.tech.map((techItem) => (
                    <span
                      key={techItem}
                      className="px-2.5 py-1 rounded-md text-xs font-mono font-medium bg-slate-950 text-slate-300 border border-slate-800 hover:border-cyanAccent/40 hover:text-cyanAccent transition-colors"
                    >
                      {techItem}
                    </span>
                  ))}
                </div>
              </GlowCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
