import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  SiReact,
  SiTypescript,
  SiJavascript,
  SiHtml5,
  SiTailwindcss,
  SiRedux,
  SiNodedotjs,
  SiExpress,
  SiNestjs,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiGit,
  SiDocker,
  SiPostman
} from 'react-icons/si';
import { FaAws } from 'react-icons/fa6';
import { Server, ShieldCheck, Activity, Database, Code, Sparkles, Layers } from 'lucide-react';
import GlowCard from '../UI/GlowCard';
import { SKILL_CATEGORIES } from '../../constants/portfolioData';

// Icon Mapping dictionary
const iconMap = {
  SiReact: <SiReact className="w-6 h-6" />,
  SiTypescript: <SiTypescript className="w-6 h-6" />,
  SiJavascript: <SiJavascript className="w-6 h-6" />,
  SiHtml5: <SiHtml5 className="w-6 h-6" />,
  SiTailwindcss: <SiTailwindcss className="w-6 h-6" />,
  SiRedux: <SiRedux className="w-6 h-6" />,
  SiNodedotjs: <SiNodedotjs className="w-6 h-6" />,
  SiExpress: <SiExpress className="w-6 h-6" />,
  SiNestjs: <SiNestjs className="w-6 h-6" />,
  SiMongodb: <SiMongodb className="w-6 h-6" />,
  SiMysql: <SiMysql className="w-6 h-6" />,
  SiPostgresql: <SiPostgresql className="w-6 h-6" />,
  SiGit: <SiGit className="w-6 h-6" />,
  SiDocker: <SiDocker className="w-6 h-6" />,
  SiPostman: <SiPostman className="w-6 h-6" />,
  SiAmazonaws: <FaAws className="w-6 h-6" />,
  Server: <Server className="w-6 h-6" />,
  ShieldCheck: <ShieldCheck className="w-6 h-6" />,
  Activity: <Activity className="w-6 h-6" />,
  Database: <Database className="w-6 h-6" />,
  Code: <Code className="w-6 h-6" />
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [hoveredSkill, setHoveredSkill] = useState(null);

  const filteredCategories = activeCategory === 'all'
    ? SKILL_CATEGORIES
    : SKILL_CATEGORIES.filter(cat => cat.id === activeCategory);

  return (
    <section id="skills" className="py-24 relative bg-grid-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-cyanAccent/30 text-cyanAccent text-xs font-semibold uppercase tracking-widest"
          >
            <Layers className="w-3.5 h-3.5" />
            Technical Expertise
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold font-heading text-slate-100"
          >
            Skills & <span className="text-gradient-primary">Technologies</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 max-w-2xl mx-auto text-base"
          >
            Categorized technical stack backed by hands-on industry experience building high-concurrency systems and medical platforms.
          </motion.p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center items-center gap-2 mb-12">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-5 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
              activeCategory === 'all'
                ? 'bg-gradient-to-r from-electricBlue to-cyanAccent text-slate-950 font-bold shadow-[0_0_15px_rgba(6,182,212,0.4)]'
                : 'glass-panel border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
            }`}
          >
            All Skills
          </button>
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-electricBlue to-cyanAccent text-slate-950 font-bold shadow-[0_0_15px_rgba(6,182,212,0.4)]'
                  : 'glass-panel border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Categories Grid */}
        <div className="space-y-12">
          {filteredCategories.map((category, catIdx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: catIdx * 0.1 }}
              className="space-y-6"
            >
              <h3 className="text-xl font-bold font-heading text-slate-200 border-l-4 border-cyanAccent pl-3 flex items-center gap-2">
                <span>{category.title}</span>
                <span className="text-xs font-mono font-normal text-slate-400">({category.skills.length} skills)</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.skills.map((skill, skillIdx) => (
                  <GlowCard
                    key={skill.name}
                    onMouseEnter={() => setHoveredSkill(skill.name)}
                    onMouseLeave={() => setHoveredSkill(null)}
                    glowColor={skill.color + '25'}
                    className="p-5 bg-slate-900/80 border border-slate-800 hover:border-slate-700 group transition-all duration-300 relative"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div
                          className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 transition-transform duration-300 group-hover:scale-110"
                          style={{ color: skill.color }}
                        >
                          {iconMap[skill.icon] || <Code className="w-6 h-6" />}
                        </div>
                        <div>
                          <h4 className="font-heading font-bold text-slate-100 group-hover:text-cyanAccent transition-colors">
                            {skill.name}
                          </h4>
                          <span className="text-xs text-slate-400 font-mono">Proficiency</span>
                        </div>
                      </div>
                      <span className="text-sm font-extrabold font-mono text-cyanAccent bg-cyanAccent/10 px-2.5 py-1 rounded-lg border border-cyanAccent/20">
                        {skill.level}%
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full bg-slate-950 rounded-full h-2 overflow-hidden p-[1px] border border-slate-800">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: 'easeOut', delay: skillIdx * 0.05 }}
                        className="h-full rounded-full"
                        style={{
                          background: `linear-gradient(90deg, #3B82F6 0%, ${skill.color} 100%)`,
                          boxShadow: `0 0 10px ${skill.color}80`
                        }}
                      />
                    </div>

                    {/* Interactive Hover Tooltip / Detail description */}
                    <p className="text-xs text-slate-400 mt-3 pt-2 border-t border-slate-800/60 line-clamp-2 group-hover:text-slate-300 transition-colors">
                      {skill.description}
                    </p>
                  </GlowCard>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
