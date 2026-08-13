import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, BookOpen, Award, CheckCircle2 } from 'lucide-react';
import GlowCard from '../UI/GlowCard';
import { EDUCATION, CERTIFICATIONS } from '../../constants/portfolioData';

export default function Education() {
  return (
    <section id="education" className="py-24 relative bg-grid-pattern">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-cyanAccent/30 text-cyanAccent text-xs font-semibold uppercase tracking-widest"
          >
            <GraduationCap className="w-3.5 h-3.5" />
            Academic Background
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold font-heading text-slate-100"
          >
            Education & <span className="text-gradient-primary">Certifications</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 max-w-2xl mx-auto text-base"
          >
            Strong academic foundational principles in Computer Science & Data Science paired with specialized certifications.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Education Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <div className="flex items-center gap-2.5 mb-6">
              <BookOpen className="w-5 h-5 text-cyanAccent" />
              <h3 className="text-2xl font-bold font-heading text-slate-100">Degree</h3>
            </div>

            {EDUCATION.map((edu, idx) => (
              <GlowCard
                key={idx}
                glowColor="rgba(6, 182, 212, 0.2)"
                className="p-6 bg-slate-900/90 border border-slate-800 hover:border-cyanAccent/50 transition-all duration-300 space-y-4"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-xs font-mono font-semibold text-cyanAccent bg-cyanAccent/10 px-3 py-1 rounded-full border border-cyanAccent/20 inline-block mb-2">
                      {edu.period}
                    </span>
                    <h4 className="text-xl font-bold font-heading text-slate-100">{edu.degree}</h4>
                    <p className="text-sm font-semibold text-purpleAccent mt-0.5">{edu.specialization}</p>
                    <p className="text-sm font-medium text-slate-300 mt-1">{edu.institution}</p>
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-cyanAccent/10 border border-cyanAccent/30 flex items-center justify-center text-cyanAccent shrink-0">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                </div>

                <ul className="space-y-2 pt-2 border-t border-slate-800/80">
                  {edu.highlights.map((h, hIdx) => (
                    <li key={hIdx} className="flex items-start gap-2 text-xs text-slate-300 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-cyanAccent shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </GlowCard>
            ))}
          </motion.div>

          {/* Certifications Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-6"
          >
            <div className="flex items-center gap-2.5 mb-6">
              <Award className="w-5 h-5 text-purpleAccent" />
              <h3 className="text-2xl font-bold font-heading text-slate-100">Certifications</h3>
            </div>

            <div className="space-y-4">
              {CERTIFICATIONS.map((cert, idx) => (
                <GlowCard
                  key={idx}
                  glowColor="rgba(139, 92, 246, 0.2)"
                  className="p-5 bg-slate-900/90 border border-slate-800 hover:border-purpleAccent/50 transition-all duration-300"
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div>
                      <h4 className="text-lg font-bold font-heading text-slate-100">{cert.title}</h4>
                      <p className="text-xs font-medium text-cyanAccent">{cert.issuer}</p>
                    </div>
                    <span className="text-xs font-mono font-semibold text-slate-400 bg-slate-950 px-2.5 py-1 rounded-md border border-slate-800 shrink-0">
                      {cert.date}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{cert.description}</p>
                </GlowCard>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
