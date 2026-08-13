import React from 'react';
import { ArrowUp, Sparkles, Heart } from 'lucide-react';
import { PERSONAL_INFO } from '../../constants/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-800/80 bg-slate-950 py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand & Copyright */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-electricBlue to-cyanAccent p-[2px]">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <span className="font-heading font-extrabold text-sm text-gradient-primary">VK</span>
            </div>
          </div>
          <div>
            <div className="font-heading font-bold text-slate-100 text-base flex items-center gap-1.5">
              <span>Vishal Kumar</span>
              <span className="text-xs text-slate-500 font-mono">© {new Date().getFullYear()}</span>
            </div>
            <p className="text-xs text-slate-400 font-light">
              Crafted with React 19, Vite & Tailwind CSS.
            </p>
          </div>
        </div>

        {/* Back to top */}
        <button
          onClick={scrollToTop}
          className="flex items-center gap-2 px-4 py-2 rounded-xl glass-panel border border-slate-800 hover:border-cyanAccent/50 text-slate-300 hover:text-cyanAccent text-xs font-semibold transition-all group"
        >
          <span>Back to Top</span>
          <ArrowUp className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5 text-cyanAccent" />
        </button>
      </div>
    </footer>
  );
}
