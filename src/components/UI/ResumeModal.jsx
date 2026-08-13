import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, Printer, CheckCircle, Mail, Phone, MapPin, Briefcase, GraduationCap, Award, ExternalLink } from 'lucide-react';
import { PERSONAL_INFO, EXPERIENCES, EDUCATION, SKILL_CATEGORIES } from '../../constants/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl glass-panel bg-slate-900/95 border border-cyanAccent/40 rounded-3xl p-6 sm:p-8 shadow-[0_0_50px_rgba(6,182,212,0.3)] z-10 max-h-[90vh] overflow-y-auto text-slate-100"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between gap-4 pb-6 border-b border-slate-800 mb-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold font-heading text-slate-100">Curriculum Vitae</h2>
              <p className="text-xs text-cyanAccent font-mono">Vishal Kumar - Full Stack Developer</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrint}
                className="flex items-center gap-2 px-4 py-2 rounded-xl glass-panel border border-slate-700 hover:border-cyanAccent/50 text-xs font-semibold text-slate-200 transition-colors"
              >
                <Printer className="w-4 h-4 text-cyanAccent" />
                Print / Save PDF
              </button>
              <button
                onClick={onClose}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                aria-label="Close Resume Modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Resume Document Canvas Body */}
          <div className="space-y-6 bg-slate-950/70 p-6 sm:p-8 rounded-2xl border border-slate-800">
            {/* Header */}
            <div className="border-b border-slate-800 pb-6">
              <h1 className="text-3xl font-bold font-heading text-slate-100">{PERSONAL_INFO.name}</h1>
              <p className="text-base font-semibold text-cyanAccent mt-1">{PERSONAL_INFO.title}</p>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300 mt-4">
                <div className="flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-electricBlue" />
                  <span>{PERSONAL_INFO.email}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-emeraldSuccess" />
                  <span>{PERSONAL_INFO.phone}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-purpleAccent" />
                  <span>{PERSONAL_INFO.location}</span>
                </div>
              </div>
            </div>

            {/* Summary */}
            <div>
              <h3 className="text-sm font-bold font-heading uppercase text-cyanAccent tracking-wider mb-2">
                Professional Summary
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{PERSONAL_INFO.summary}</p>
            </div>

            {/* Experience */}
            <div>
              <h3 className="text-sm font-bold font-heading uppercase text-cyanAccent tracking-wider mb-4">
                Work Experience
              </h3>
              <div className="space-y-4">
                {EXPERIENCES.map((exp, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <div className="flex flex-wrap justify-between items-baseline text-sm">
                      <span className="font-bold text-slate-100">{exp.role}</span>
                      <span className="text-xs font-mono text-cyanAccent">{exp.period}</span>
                    </div>
                    <div className="text-xs font-semibold text-purpleAccent">{exp.company}</div>
                    <ul className="space-y-1 pt-1">
                      {exp.highlights.map((h, hIdx) => (
                        <li key={hIdx} className="text-xs text-slate-300 flex items-start gap-2">
                          <span className="text-cyanAccent">•</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills */}
            <div>
              <h3 className="text-sm font-bold font-heading uppercase text-cyanAccent tracking-wider mb-3">
                Technical Skills
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {SKILL_CATEGORIES.map((cat) => (
                  <div key={cat.id} className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <div className="font-bold text-slate-200 mb-1">{cat.title}</div>
                    <div className="text-slate-400 font-mono">
                      {cat.skills.map((s) => s.name).join(', ')}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <h3 className="text-sm font-bold font-heading uppercase text-cyanAccent tracking-wider mb-2">
                Education
              </h3>
              {EDUCATION.map((edu, idx) => (
                <div key={idx} className="flex justify-between items-baseline text-xs">
                  <div>
                    <span className="font-bold text-slate-200">{edu.degree}</span> -{' '}
                    <span className="text-cyanAccent">{edu.specialization}</span> ({edu.institution})
                  </div>
                  <span className="font-mono text-slate-400">{edu.period}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
