import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData.js';

export const Skills = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');

  const currentCategory = SKILL_CATEGORIES[activeTab];

  // Filter skills across all categories if search is entered
  const filteredSkills = searchQuery.trim()
    ? SKILL_CATEGORIES.flatMap((cat) =>
        cat.skills
          .filter((s) =>
            s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            s.tags?.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))
          )
          .map((s) => ({ ...s, categoryName: cat.title }))
      )
    : [];

  return (
    <section id="skills" className="py-16 sm:py-20 border-t border-slate-200 dark:border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-12 gap-4">
          <div className="text-left">
            <div className="flex items-center gap-2 text-xs font-mono font-semibold tracking-wider text-cyan-600 dark:text-cyan-400 uppercase">
              <span>02</span>
              <span className="text-slate-400">/</span>
              <span>Technical Skills</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-2 tracking-tight">
              Modern Tech Stack & Architecture
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base max-w-xl mt-2">
              Production-tested languages, frameworks, cloud databases, and AI tooling engineered for scale.
            </p>
          </div>

          {/* Quick Skill Search */}
          <div className="relative w-full md:w-72 shrink-0">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Filter by skill, tag, or tool..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-14 py-2.5 text-xs rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all shadow-sm"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {searchQuery.trim() ? (
          /* Search Results View */
          <div className="p-4 sm:p-6 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-left">
            <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mb-4">
              Found {filteredSkills.length} matches for "{searchQuery}"
            </p>
            {filteredSkills.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
                {filteredSkills.map((skill, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-bold text-sm text-slate-900 dark:text-white">
                          {skill.name}
                        </span>
                        <span className="text-[10px] sm:text-[11px] font-mono text-cyan-600 dark:text-cyan-400 font-semibold shrink-0">
                          {skill.level}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        {skill.categoryName}
                      </p>
                    </div>

                    {skill.tags && (
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-600 dark:text-slate-400 mt-3 pt-2 border-t border-slate-200 dark:border-slate-800">
                        {skill.tags.map((tag, tIdx) => (
                          <React.Fragment key={tIdx}>
                            <span>{tag}</span>
                            {tIdx < skill.tags.length - 1 && <span>·</span>}
                          </React.Fragment>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-500 py-6 text-center">
                No matching technologies found. Try searching for "React", "Gemini", "Python", or "MongoDB".
              </p>
            )}
          </div>
        ) : (
          /* Segmented Tabs & Category Grid View */
          <div className="space-y-6 sm:space-y-8">
            
            {/* Category Segmented Tabs (Wraps cleanly on mobile so it never causes horizontal overflow) */}
            <div className="w-full flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-100 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
              {SKILL_CATEGORIES.map((category, idx) => {
                const isActive = activeTab === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => setActiveTab(idx)}
                    className={`px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
                      isActive
                        ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm ring-1 ring-slate-200 dark:ring-slate-700'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/50 dark:hover:bg-slate-800/50'
                    }`}
                  >
                    {category.title}
                  </button>
                );
              })}
            </div>

            {/* Selected Category Showcase */}
            <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 shadow-sm text-left">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5 sm:mb-6 pb-4 sm:pb-6 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                    {currentCategory.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                    {currentCategory.description}
                  </p>
                </div>
                <div className="text-xs font-mono text-cyan-600 dark:text-cyan-400 font-medium shrink-0">
                  {currentCategory.skills.length} core technologies
                </div>
              </div>

              {/* Grid of skills */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-5">
                {currentCategory.skills.map((skill, sIdx) => (
                  <div
                    key={sIdx}
                    className="group relative p-4 sm:p-5 rounded-xl sm:rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 hover:border-cyan-500/50 dark:hover:border-cyan-500/50 transition-all hover:shadow-md"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-bold text-sm sm:text-base text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                        {skill.name}
                      </span>
                      <span className="text-[10px] sm:text-[11px] font-mono px-2 py-0.5 rounded-md bg-slate-200/60 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold shrink-0">
                        {skill.level}
                      </span>
                    </div>

                    {skill.tags && (
                      <div className="mt-2.5 sm:mt-3 flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs text-slate-500 dark:text-slate-400 font-mono">
                        {skill.tags.map((tag, tIdx) => (
                          <React.Fragment key={tIdx}>
                            <span>{tag}</span>
                            {tIdx < skill.tags.length - 1 && <span className="text-slate-400">·</span>}
                          </React.Fragment>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Quick architectural summary strip */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-4 text-left">
              <div className="p-4 rounded-xl bg-slate-100/70 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300">
                <span className="font-bold text-slate-900 dark:text-white block mb-0.5">Frontend Excellence</span>
                React 19, Next.js, Vite, Tailwind CSS v4, Motion, Semantic Accessibility.
              </div>
              <div className="p-4 rounded-xl bg-slate-100/70 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300">
                <span className="font-bold text-slate-900 dark:text-white block mb-0.5">Backend & Architecture</span>
                Node.js, Express REST APIs, MongoDB Mongoose, Firebase Auth, Rate Limiting.
              </div>
              <div className="p-4 rounded-xl bg-slate-100/70 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300">
                <span className="font-bold text-slate-900 dark:text-white block mb-0.5">GenAI & Agents</span>
                Google Gemini SDK, LangChain RAG, Groq High-Speed Inference, Streamlit CV.
              </div>
            </div>

          </div>
        )}

      </div>
    </section>
  );
};