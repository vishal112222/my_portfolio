import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Send, Mail, Phone, ChevronDown, Sparkles } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa6';
import ParticleBackground from './ParticleBackground';
import TypewriterEffect from './TypewriterEffect';
import { PERSONAL_INFO } from '../../constants/portfolioData';

export default function Hero({ onOpenResume }) {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -80;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1.0] },
    },
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-grid-pattern">
      <ParticleBackground />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center text-center space-y-8"
        >
          {/* Status Badge */}
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-cyanAccent/30 shadow-[0_0_20px_rgba(6,182,212,0.2)]">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
            </span>
            <span className="text-xs font-semibold text-slate-200 tracking-wide uppercase flex items-center gap-1.5">
              Available for Full-Time Roles & Enterprise Projects
            </span>
          </motion.div>

          {/* Main Title */}
          <motion.div variants={itemVariants} className="space-y-4 max-w-4xl">
            <h1 className="text-5xl sm:text-7xl md:text-8xl font-extrabold tracking-tight font-heading leading-tight">
              <span className="text-slate-100">VISHAL </span>
              <span className="text-gradient-primary">KUMAR</span>
            </h1>
            <div className="flex items-center justify-center gap-2 pt-2">
              <Sparkles className="w-5 h-5 text-cyanAccent animate-pulse" />
              <TypewriterEffect words={PERSONAL_INFO.typingRoles} />
            </div>
          </motion.div>

          {/* Bio Description */}
          <motion.p
            variants={itemVariants}
            className="text-lg sm:text-xl text-slate-300 max-w-2xl leading-relaxed font-light"
          >
            I build scalable, high-performance web applications with{' '}
            <span className="text-white font-medium">React</span>,{' '}
            <span className="text-white font-medium">Node.js</span>,{' '}
            <span className="text-white font-medium">TypeScript</span>, and modern enterprise medical imaging stack (
            <span className="text-cyanAccent font-medium">OHIF Viewer & Orthanc PACS</span>).
          </motion.p>

          {/* Action CTAs */}
          <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <motion.button
              onClick={onOpenResume}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2.5 px-8 py-4 rounded-xl bg-gradient-to-r from-electricBlue via-cyanAccent to-purpleAccent text-slate-950 font-bold text-base shadow-[0_0_25px_rgba(59,130,246,0.4)] hover:shadow-[0_0_35px_rgba(6,182,212,0.6)] transition-all duration-300 cursor-pointer"
            >
              <FileText className="w-5 h-5 stroke-[2.5]" />
              Download Resume
            </motion.button>

            <motion.button
              onClick={() => scrollToSection('contact')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2.5 px-8 py-4 rounded-xl glass-panel border border-slate-700 hover:border-cyanAccent/60 text-slate-100 font-semibold text-base shadow-lg hover:shadow-[0_0_20px_rgba(6,182,212,0.2)] transition-all duration-300 cursor-pointer"
            >
              <Send className="w-5 h-5 text-cyanAccent" />
              Contact Me
            </motion.button>
          </motion.div>

          {/* Social Links */}
          <motion.div variants={itemVariants} className="flex items-center justify-center gap-5 pt-6">
            <a
              href={PERSONAL_INFO.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="p-3 rounded-xl glass-panel border border-slate-700/60 text-slate-300 hover:text-cyanAccent hover:border-cyanAccent/50 transition-all duration-300 hover:-translate-y-1 shadow-md hover:shadow-[0_0_15px_rgba(6,182,212,0.3)]"
            >
              <FaGithub className="w-5 h-5" />
            </a>
            <a
              href={PERSONAL_INFO.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="p-3 rounded-xl glass-panel border border-slate-700/60 text-slate-300 hover:text-electricBlue hover:border-electricBlue/50 transition-all duration-300 hover:-translate-y-1 shadow-md hover:shadow-[0_0_15px_rgba(59,130,246,0.3)]"
            >
              <FaLinkedin className="w-5 h-5" />
            </a>
            <a
              href={PERSONAL_INFO.socials.email}
              aria-label="Email Contact"
              className="p-3 rounded-xl glass-panel border border-slate-700/60 text-slate-300 hover:text-purpleAccent hover:border-purpleAccent/50 transition-all duration-300 hover:-translate-y-1 shadow-md hover:shadow-[0_0_15px_rgba(139,92,246,0.3)]"
            >
              <Mail className="w-5 h-5" />
            </a>
            <a
              href={PERSONAL_INFO.socials.phone}
              aria-label="Phone Contact"
              className="p-3 rounded-xl glass-panel border border-slate-700/60 text-slate-300 hover:text-emeraldSuccess hover:border-emeraldSuccess/50 transition-all duration-300 hover:-translate-y-1 shadow-md hover:shadow-[0_0_15px_rgba(16,185,129,0.3)]"
            >
              <Phone className="w-5 h-5" />
            </a>
          </motion.div>

          {/* Scroll Down Indicator */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="pt-12 cursor-pointer"
            onClick={() => scrollToSection('about')}
          >
            <div className="flex flex-col items-center gap-1 text-slate-400 hover:text-cyanAccent transition-colors">
              <span className="text-xs uppercase tracking-widest font-mono">Scroll Down</span>
              <ChevronDown className="w-5 h-5 text-cyanAccent" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
