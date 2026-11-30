import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  Sparkles,
  Download
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData.js';

const originalPhoto = PERSONAL_INFO.avatarUrl;

export const Hero = ({ onOpenResume, onOpenRecruiterScan }) => {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter effect
  useEffect(() => {
    const roles = PERSONAL_INFO.subtitles;
    const currentRole = roles[currentRoleIndex];
    const typingSpeed = isDeleting ? 40 : 80;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayedText.length < currentRole.length) {
          setDisplayedText(currentRole.slice(0, displayedText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (displayedText.length > 0) {
          setDisplayedText(currentRole.slice(0, displayedText.length - 1));
        } else {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, currentRoleIndex]);

  return (
    <section id="hero" className="relative min-h-[92vh] flex items-center justify-center pt-24 sm:pt-28 pb-14 sm:pb-16 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 sm:w-150 h-72 sm:h-150 bg-linear-to-tr from-cyan-600/15 via-indigo-600/10 to-violet-600/15 rounded-full blur-3xl pointer-events-none dark:opacity-70 opacity-40 animate-ambient-glow" />
      <div className="absolute top-1/3 -right-20 w-72 sm:w-96 h-72 sm:h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -left-20 w-72 sm:w-96 h-72 sm:h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Grid Pattern overlay */}
      <div
        className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[32px_32px] mask-[radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">

          {/* Left Column: Bio & Headline */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">

            {/* Status indicator badge */}
            <div className="inline-flex flex-wrap items-center gap-1.5 sm:gap-2 px-3 py-1.5 rounded-2xl sm:rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-[11px] sm:text-xs font-medium text-slate-800 dark:text-slate-200 mb-5 sm:mb-6 shadow-sm">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Open to Software Engineering & AI Roles</span>
              <span className="text-slate-400 dark:text-slate-600 hidden xs:inline">·</span>
              <span className="text-cyan-600 dark:text-cyan-400 font-semibold">2026–2027</span>
            </div>

            {/* Main Greeting */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
              Hi, I'm <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-500 via-indigo-500 to-violet-500">Shirsam Bhattacharjee</span>
            </h1>

            {/* Dynamic Typewriter Role */}
            <div className="min-h-12 sm:min-h-12 mt-3 flex items-center w-full">
              <p className="text-base sm:text-xl md:text-2xl font-mono font-semibold text-slate-700 dark:text-slate-300 flex items-center flex-wrap">
                <span className="text-cyan-600 dark:text-cyan-400 mr-2">{'>'}</span>
                <span>{displayedText}</span>
                <span className="inline-block w-2 sm:w-2.5 h-5 sm:h-6 ml-1 bg-cyan-500 animate-pulse" />
              </p>
            </div>

            {/* Short Narrative Synthesis */}
            <p className="mt-3 sm:mt-4 text-sm sm:text-base md:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
              Information Technology undergraduate at <strong className="text-slate-900 dark:text-white font-semibold">Jalpaiguri Government Engineering College</strong> (9.14 SGPA).
              Crafting high-velocity web applications, civic-tech systems, and autonomous AI agents powered by the <span className="text-cyan-600 dark:text-cyan-400 font-medium">MERN stack</span>, <span className="text-indigo-600 dark:text-indigo-400 font-medium">Google Gemini</span>, and <span className="text-violet-600 dark:text-violet-400 font-medium">LangChain</span>.
            </p>

            {/* Action Buttons (Mobile-first stacked/grid, Desktop inline) */}
            <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 w-full sm:w-auto">
              <a
                href="#projects"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-linear-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white font-semibold text-sm shadow-lg shadow-cyan-600/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <div className="grid grid-cols-2 sm:flex gap-2.5 sm:gap-3 w-full sm:w-auto">
                <button
                  onClick={onOpenResume}
                  className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3.5 rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-900 dark:text-white font-semibold text-xs sm:text-sm border border-slate-300 dark:border-slate-800 shadow-sm transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                >
                  <Download className="w-4 h-4 text-cyan-500 shrink-0" />
                  <span>Resume</span>
                </button>

                <button
                  onClick={onOpenRecruiterScan}
                  className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-3.5 rounded-xl bg-indigo-50/80 dark:bg-indigo-950/40 hover:bg-indigo-100 dark:hover:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 font-semibold text-xs border border-indigo-200 dark:border-indigo-800/60 transition-colors cursor-pointer"
                  title="60-second summary for recruiters"
                >
                  <Sparkles className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                  <span>Recruiter View</span>
                </button>
              </div>
            </div>

            {/* Social & Direct Contact Links */}
            <div className="mt-7 sm:mt-8 flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              <span className="text-[11px] uppercase tracking-wider font-semibold text-slate-500">
                Connect:
              </span>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium"
              >
                <Linkedin className="w-4 h-4 text-blue-500" />
                <span>LinkedIn</span>
              </a>

              <span className="text-slate-300 dark:text-slate-700">·</span>

              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 hover:text-slate-900 dark:hover:text-white transition-colors font-medium"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>

              <span className="text-slate-300 dark:text-slate-700">·</span>

              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="flex items-center gap-1.5 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors font-medium"
              >
                <Mail className="w-4 h-4 text-cyan-500" />
                <span>Email</span>
              </a>
            </div>

          </div>

          {/* Right Column: Profile Picture Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end relative mt-2 lg:mt-0">
            <div className="relative w-full max-w-xs sm:max-w-sm md:max-w-md">

              {/* Outer Decorative Gradient Frame */}
              <div className="relative p-1.5 sm:p-2 rounded-3xl bg-linear-to-tr from-cyan-500/40 via-indigo-500/20 to-violet-500/40 shadow-2xl backdrop-blur-sm">

                {/* Inner Card Container */}
                <div className="relative rounded-2xl overflow-hidden bg-slate-900 border border-slate-800">

                  {/* Photo Spot */}
                  <div className="relative aspect-3/4 w-full overflow-hidden bg-slate-950">
                    <img
                      src={originalPhoto || PERSONAL_INFO.avatarUrl}
                      alt="Shirsam Bhattacharjee - Software & AI Engineer"
                      className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-105"
                    />

                    {/* Subtle bottom gradient for card legibility */}
                    <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/20 to-transparent" />

                    {/* Floating Tech Badges within photo container */}
                    <div className="absolute bottom-3.5 sm:bottom-4 left-3.5 sm:left-4 right-3.5 sm:right-4 flex flex-col gap-2">
                      <div className="flex items-center justify-between gap-2 text-xs text-white">
                        <div className="min-w-0">
                          <p className="font-bold text-sm tracking-wide truncate">Shirsam Bhattacharjee</p>
                          <p className="text-slate-300 text-[11px] truncate">JGEC '28 · B.Tech IT</p>
                        </div>
                        <div className="px-2 py-1 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-mono text-[10px] sm:text-[11px] font-bold shrink-0">
                          9.14 SGPA
                        </div>
                      </div>

                      {/* Quiet metadata line */}
                      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-[10px] sm:text-[11px] text-cyan-300 font-mono pt-1.5 border-t border-white/10">
                        <span>React</span>
                        <span>·</span>
                        <span>Node.js</span>
                        <span>·</span>
                        <span>Gemini AI</span>
                        <span>·</span>
                        <span>MongoDB</span>
                      </div>
                    </div>
                  </div>

                </div>
              </div>

              {/* Floating Architectural Badge: AI Innovator (Desktop/Tablet) */}
              <div className="absolute -bottom-5 -left-4 hidden md:flex items-center gap-2 p-2.5 rounded-xl bg-white/95 dark:bg-slate-900/95 border border-slate-200/80 dark:border-slate-800/80 shadow-lg backdrop-blur-md">
                <div className="w-7 h-7 rounded-lg bg-violet-500/10 text-violet-600 dark:text-violet-400 flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-[11px] font-bold leading-tight text-slate-900 dark:text-white">
                    AI Innovator
                  </p>
                  <p className="text-[9px] leading-tight text-slate-500 dark:text-slate-400">
                    Ideas into Applications
                  </p>
                </div>
              </div>

              {/* Floating Architectural Badge: MERN + Gemini (Desktop/Tablet) */}
              <div className="absolute -top-4 -right-4 hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg backdrop-blur-md">
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-ping" />
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                  MERN + GenAI Stack
                </span>
              </div>

            </div>
          </div>

        </div>

        {/* Bottom Key Stats Bar */}
        <div className="mt-12 sm:mt-16 pt-8 border-t border-slate-200 dark:border-slate-800/80 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {PERSONAL_INFO.stats.map((stat, i) => (
            <div key={i} className="p-3 sm:p-0 rounded-xl bg-white/50 dark:bg-slate-900/30 sm:bg-transparent sm:dark:bg-transparent border border-slate-200/60 dark:border-slate-800/60 sm:border-none flex flex-col text-left">
              <span className="text-xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                {stat.value}
              </span>
              <span className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};