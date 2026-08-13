import React from 'react';
import { motion } from 'framer-motion';
import { Award, Briefcase, Code, CheckCircle, Terminal, MapPin, Mail, Phone, Sparkles } from 'lucide-react';
import GlowCard from '../UI/GlowCard';
import { PERSONAL_INFO, STATS } from '../../constants/portfolioData';

export default function About() {
  const statIcons = [Briefcase, Code, Award, CheckCircle];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-cyanAccent/30 text-cyanAccent text-xs font-semibold uppercase tracking-widest"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Discover My Story
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold font-heading text-slate-100"
          >
            About <span className="text-gradient-primary">Me</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-400 max-w-2xl mx-auto text-base"
          >
            Architecting modern web solutions with precision, enterprise scalability, and exceptional visual design.
          </motion.p>
        </div>

        {/* Split Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Avatar & Glow Badge */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative group w-full max-w-md">
              {/* Outer Animated Gradient Aura */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-electricBlue via-cyanAccent to-purpleAccent opacity-70 blur-xl group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt" />

              {/* Glass Inner Frame */}
              <GlowCard className="p-6 relative bg-slate-900/90 border border-slate-700/80 rounded-3xl">
                <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-slate-950 flex flex-col items-center justify-center p-6 border border-slate-800 group">
                  {/* Decorative Tech Graphic / Avatar Illustration */}
                  <div className="absolute inset-0 bg-gradient-to-b from-cyanAccent/10 via-transparent to-purpleAccent/10 opacity-60" />
                  
                  {/* Central Avatar Visual Element */}
                  <div className="relative z-10 w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-gradient-to-tr from-electricBlue via-cyanAccent to-purpleAccent p-[3px] shadow-[0_0_30px_rgba(6,182,212,0.4)] mb-6">
                    <div className="w-full h-full rounded-full bg-[#0F172A] flex items-center justify-center overflow-hidden relative">
                      <span className="font-heading text-5xl font-extrabold text-gradient-primary">VK</span>
                      <div className="absolute inset-0 bg-grid-pattern opacity-30" />
                    </div>
                  </div>

                  <div className="text-center z-10">
                    <h3 className="text-2xl font-bold font-heading text-white">Vishal Kumar</h3>
                    <p className="text-sm font-medium text-cyanAccent mt-1">Full Stack Developer</p>
                    <div className="flex items-center justify-center gap-2 text-xs text-slate-400 mt-3">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      <span>Sirsa, Haryana, India</span>
                    </div>
                  </div>
                </div>

                {/* Floating Experience Badge */}
                <div className="absolute -bottom-5 right-4 glass-panel bg-slate-900/95 border border-cyanAccent/40 p-3 rounded-2xl shadow-[0_0_20px_rgba(6,182,212,0.3)] flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-cyanAccent/20 flex items-center justify-center text-cyanAccent font-bold">
                    <Terminal className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-300">Clean Architecture</div>
                    <div className="text-[11px] text-cyanAccent font-mono">Production Ready</div>
                  </div>
                </div>
              </GlowCard>
            </div>
          </motion.div>

          {/* Right Column: Bio & Key Takeaways */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="space-y-4">
              <h3 className="text-2xl sm:text-3xl font-bold font-heading text-slate-100">
                Crafting modern digital experiences with <span className="text-gradient-cyan">React & Node.js</span>
              </h3>
              <p className="text-slate-300 leading-relaxed text-base">
                {PERSONAL_INFO.summary}
              </p>
              <p className="text-slate-400 leading-relaxed text-sm">
                Driven by clean code principles and modular frontend architecture, I bridge the gap between complex backend APIs and elegant client interfaces. My enterprise background includes engineering DICOM viewer solutions, real-time communication modules, and AI-integrated learning tools.
              </p>
            </div>

            {/* Contact Quick Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                <Mail className="w-5 h-5 text-electricBlue" />
                <div className="overflow-hidden">
                  <div className="text-xs text-slate-400">Email</div>
                  <a href={`mailto:${PERSONAL_INFO.email}`} className="text-sm font-medium text-slate-200 hover:text-cyanAccent truncate block">
                    {PERSONAL_INFO.email}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                <Phone className="w-5 h-5 text-emeraldSuccess" />
                <div>
                  <div className="text-xs text-slate-400">Phone</div>
                  <a href={`tel:${PERSONAL_INFO.phone}`} className="text-sm font-medium text-slate-200 hover:text-cyanAccent block">
                    {PERSONAL_INFO.phone}
                  </a>
                </div>
              </div>
            </div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
              {STATS.map((stat, idx) => {
                const IconComponent = statIcons[idx % statIcons.length];
                return (
                  <GlowCard key={idx} className="p-4 bg-slate-900/80 border border-slate-800 text-center hover:border-cyanAccent/40">
                    <IconComponent className="w-6 h-6 text-cyanAccent mx-auto mb-2 opacity-80" />
                    <div className="text-3xl font-extrabold font-heading text-gradient-primary">
                      {stat.value}{stat.suffix}
                    </div>
                    <div className="text-xs font-medium text-slate-400 mt-1">{stat.label}</div>
                  </GlowCard>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
