import React from 'react';
import { 
  Award, 
  Calendar, 
  Building2, 
  CheckCircle2, 
  ExternalLink, 
  Sparkles, 
  Rocket 
} from 'lucide-react';
import { EXPERIENCE_DATA } from '../data/portfolioData.js';

export const Experience = () => {
  return (
    <section id="experience" className="py-16 sm:py-20 border-t border-slate-200 dark:border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start text-left mb-10 sm:mb-14">
          <div className="flex items-center gap-2 text-xs font-mono font-semibold tracking-wider text-cyan-600 dark:text-cyan-400 uppercase">
            <span>04</span>
            <span className="text-slate-400">/</span>
            <span>Certifications & Hackathons</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-2 tracking-tight">
            Industry Simulations & Achievements
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base max-w-xl mt-2">
            Rigorous hands-on programs with Tata Group, Google, Kaggle, and the Indian Space Research Organisation (ISRO).
          </p>
        </div>

        {/* Experience Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 text-left">
          {EXPERIENCE_DATA.map((item, idx) => {
            const isHackathon = item.type === 'Hackathon';
            const isGoogle = item.organization.includes('Google');
            
            return (
              <div
                key={idx}
                className="relative flex flex-col justify-between p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-lg transition-all hover:border-slate-300 dark:hover:border-slate-700"
              >
                <div>
                  {/* Top Badge & Date */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold ${
                      isHackathon 
                        ? 'bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800/60'
                        : isGoogle
                        ? 'bg-blue-50 dark:bg-blue-950/50 text-blue-800 dark:text-blue-300 border border-blue-200 dark:border-blue-800/60'
                        : 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60'
                    }`}>
                      {isHackathon ? (
                        <Rocket className="w-3.5 h-3.5 shrink-0" />
                      ) : (
                        <Award className="w-3.5 h-3.5 shrink-0" />
                      )}
                      <span>{item.badgeText || item.type}</span>
                    </span>

                    <span className="text-xs font-mono text-slate-600 dark:text-slate-400 flex items-center gap-1 shrink-0">
                      <Calendar className="w-3 h-3" />
                      <span>{item.period}</span>
                    </span>
                  </div>

                  {/* Title & Organization */}
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-xs font-semibold text-cyan-700 dark:text-cyan-400 mt-1.5 flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400 shrink-0" />
                    <span>{item.organization}</span>
                  </p>

                  {/* Bullets */}
                  <ul className="mt-4 sm:mt-5 space-y-2.5 border-t border-slate-100 dark:border-slate-800/80 pt-4 text-xs text-slate-700 dark:text-slate-300">
                    {item.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-500 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer Tag */}
                <div className="mt-5 sm:mt-6 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  <span>Verified Credentials</span>
                  <span className="text-cyan-700 dark:text-cyan-400 font-semibold">Active</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Hackathon Spotlight Card (Fixed Light & Dark Mode Contrast + Mobile Layout) */}
        <div className="mt-8 sm:mt-10 p-5 sm:p-8 rounded-2xl sm:rounded-3xl bg-linear-to-r from-indigo-50 via-purple-50/80 to-cyan-50/70 dark:from-indigo-950/50 dark:via-purple-950/35 dark:to-slate-900/80 border border-indigo-200 dark:border-indigo-500/30 shadow-sm text-left flex flex-col md:flex-row md:items-center justify-between gap-5 sm:gap-6">
          <div className="space-y-1.5">
            <span className="text-xs font-mono font-bold text-indigo-700 dark:text-indigo-400 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
              <span>Project Proposal Contributor</span>
            </span>
            <h4 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white leading-snug">
              ISRO × Hack2Skill: Bharatiya Antariksh Hackathon 2026
            </h4>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 max-w-2xl leading-relaxed">
              Engineered an end-to-end technical proposal tackling an official ISRO problem statement, spanning space-tech architectures and system scalability.
            </p>
          </div>

          <a
            href="https://lnkd.in/p/ghm3nkUC"
            target="_blank"
            rel="noreferrer"
            className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-600 dark:hover:bg-indigo-500 text-white font-semibold text-xs sm:text-sm transition-all shadow-md shrink-0 cursor-pointer"
          >
            <span>View Achievement Post</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

      </div>
    </section>
  );
};