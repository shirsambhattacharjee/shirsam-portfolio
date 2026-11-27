import React from 'react';
import {
  GraduationCap,
  MapPin,
  Code,
  Sparkles,
  Compass,
  Layers,
  CheckCircle2
} from 'lucide-react';
import { EDUCATION_DATA } from '../data/portfolioData.js';

export const About = () => {
  return (
    <section id="about" className="py-16 sm:py-20 border-t border-slate-200 dark:border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex flex-col items-start text-left mb-10 sm:mb-14">
          <div className="flex items-center gap-2 text-xs font-mono font-semibold tracking-wider text-cyan-600 dark:text-cyan-400 uppercase">
            <span>01</span>
            <span className="text-slate-400">/</span>
            <span>About Me</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-2 tracking-tight">
            Engineering Rigor Meets Modern AI Systems
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base max-w-2xl mt-2">
            A synthesis of academic excellence, deep engineering intuition, and hands-on full-stack product building.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">

          {/* Left Column: Narrative & Core Philosophy */}
          <div className="lg:col-span-7 space-y-6 text-left">

            <div className="p-5 sm:p-8 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 shadow-sm leading-relaxed text-sm sm:text-base text-slate-600 dark:text-slate-300 space-y-4">
              <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Compass className="w-5 h-5 text-cyan-500 shrink-0" />
                <span>Professional Summary</span>
              </h3>

              <p>
                I am an aspiring Software Engineer pursuing
                <strong className="text-slate-900 dark:text-white font-medium"> B.Tech in Information Technology at Jalpaiguri Government Engineering College (JGEC)</strong>,
                with a current <strong className="text-cyan-600 dark:text-cyan-400 font-semibold">YGPA of 9.14</strong>. My work focuses on building robust full-stack applications and integrating intelligence into software through Generative AI, LLM orchestration, and modern cloud architecture.
              </p>

              <p>
                Rather than treating AI as a buzzword, I specialize in practical architectures: utilizing
                <span className="text-slate-900 dark:text-white font-medium"> Google Gemini API</span>,
                <span className="text-slate-900 dark:text-white font-medium"> LangChain</span>, and
                <span className="text-slate-900 dark:text-white font-medium"> Groq LPUs</span> to solve concrete problems. My portfolio spans platforms like
                <strong className="text-slate-900 dark:text-white font-medium"> SchemeAid</strong>, which helps citizens discover 2,000+ government welfare schemes, to automated
                <strong className="text-slate-900 dark:text-white font-medium"> AI Code Reviewers</strong> and computer-vision biometric systems.
              </p>

              <p>
                I am continuously strengthening my skills in
                <strong className="text-slate-900 dark:text-white font-medium"> Data Structures and Algorithms, C++, and Object-Oriented Programming</strong> while learning through hands-on development. My goal is to build reliable, user-focused software, solve meaningful problems, and grow as a software engineer.
              </p>
            </div>

            {/* Core Pillars Bento */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
              <div className="p-4 sm:p-5 rounded-xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800/80">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/10 text-cyan-500 flex items-center justify-center mb-3">
                  <Layers className="w-4 h-4" />
                </div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-1">MERN & Full-Stack</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal">
                  Building full-stack applications with React, Node.js, Express, and MongoDB.
                </p>
              </div>

              <div className="p-4 sm:p-5 rounded-xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800/80">
                <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-500 flex items-center justify-center mb-3">
                  <Sparkles className="w-4 h-4" />
                </div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-1">Generative AI & LLMs</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal">
                  Building AI-powered applications with Gemini API, LangChain, Groq, and RAG.
                </p>
              </div>

              <div className="p-4 sm:p-5 rounded-xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800/80">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-500 flex items-center justify-center mb-3">
                  <Code className="w-4 h-4" />
                </div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-1">DSA & Problem Solving</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal">
                  Strengthening problem-solving skills through C, C++, Python, and algorithmic thinking.
                </p>
              </div>
            </div>

          </div>

          {/* Right Column: Education Timeline */}
          <div className="lg:col-span-5 space-y-4 text-left">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-indigo-500 shrink-0" />
                <span>Education Background</span>
              </h3>
              <span className="text-xs font-mono text-cyan-600 dark:text-cyan-400">
                Academic Track Record
              </span>
            </div>

            {EDUCATION_DATA.map((edu, idx) => (
              <div
                key={idx}
                className="relative p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 shadow-sm transition-all hover:border-slate-300 dark:hover:border-slate-700"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h4 className="font-bold text-base text-slate-900 dark:text-white leading-snug">
                      {edu.institution}
                    </h4>
                    <p className="text-xs text-cyan-600 dark:text-cyan-400 font-medium mt-0.5">
                      {edu.degree}
                    </p>
                    <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mt-1.5">
                      <MapPin className="w-3.5 h-3.5 shrink-0" />
                      <span>{edu.location}</span>
                      <span>·</span>
                      <span>{edu.period}</span>
                    </div>
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-2 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100 dark:border-slate-800/60 shrink-0">
                    <span className="inline-block px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/60 text-emerald-700 dark:text-emerald-300 font-mono text-xs font-bold">
                      {edu.score}
                    </span>
                    <span className="block text-[10px] text-slate-400 sm:mt-0.5">
                      {edu.scoreType}
                    </span>
                  </div>
                </div>

                {edu.highlights && (
                  <ul className="mt-4 space-y-2 border-t border-slate-100 dark:border-slate-800/80 pt-3 text-xs text-slate-600 dark:text-slate-300">
                    {edu.highlights.map((highlight, hIdx) => (
                      <li key={hIdx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-500 shrink-0 mt-0.5" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}

            {/* Quick Contact snippet card */}
            <div className="p-4 rounded-xl bg-linear-to-r from-cyan-950/20 via-indigo-950/20 to-transparent border border-cyan-500/20 text-xs text-slate-600 dark:text-slate-300 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="font-semibold text-slate-900 dark:text-white">Interested in collaborating?</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Available for Summer / Fall 2026 roles</p>
              </div>
              <a
                href="#contact"
                className="w-full sm:w-auto text-center px-3.5 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-semibold text-xs shadow-sm transition-colors shrink-0"
              >
                Reach Out
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};