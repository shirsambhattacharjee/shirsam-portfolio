import React, { useState } from 'react';
import { 
  X, 
  Zap, 
  Check, 
  Mail, 
  Phone, 
  FileText, 
  ShieldCheck, 
  ExternalLink, 
  Github, 
  Linkedin 
} from 'lucide-react';
import { PERSONAL_INFO, PROJECTS } from '../data/portfolioData.js';
import originalPhoto from '../assets/images/shirsam_original_photo_1791986115532.png';

export const RecruiterScanModal = ({ isOpen, onClose, onOpenResume }) => {
  const [copiedType, setCopiedType] = useState(null);

  if (!isOpen) return null;

  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-2xl rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden z-10 text-left my-8 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-indigo-50/70 dark:bg-indigo-950/40">
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-indigo-500 animate-pulse" />
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <span>Recruiter 60-Second Scan</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-indigo-200 dark:bg-indigo-900/60 text-indigo-800 dark:text-indigo-300 font-semibold">
                  Executive TL;DR
                </span>
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[80vh] overflow-y-auto">
          
          {/* Candidate Card */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl overflow-hidden bg-slate-900 shrink-0 border border-slate-700">
                <img
                  src={originalPhoto || PERSONAL_INFO.avatarUrl}
                  alt={PERSONAL_INFO.name}
                  className="w-full h-full object-cover object-top"
                  onError={(e) => {
                    e.currentTarget.src = originalPhoto;
                  }}
                />
              </div>

              <div>
                <h4 className="font-bold text-base text-slate-900 dark:text-white">
                  {PERSONAL_INFO.name}
                </h4>
                <p className="text-xs text-cyan-600 dark:text-cyan-400 font-medium">
                  Information Technology @ Jalpaiguri Govt. Engg. College
                </p>
                <div className="flex items-center gap-2 text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-1">
                  <span>Class of 2028</span>
                  <span>·</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold"> 9.14 SGPA</span>
                </div>
              </div>
            </div>

            <div className="flex sm:flex-col gap-2 shrink-0">
              <button
                onClick={() => handleCopy(PERSONAL_INFO.email, 'email')}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                {copiedType === 'email' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Mail className="w-3.5 h-3.5" />}
                <span>{copiedType === 'email' ? 'Copied Email' : 'Copy Email'}</span>
              </button>

              <button
                onClick={() => handleCopy(PERSONAL_INFO.phone, 'phone')}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                {copiedType === 'phone' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Phone className="w-3.5 h-3.5" />}
                <span>{copiedType === 'phone' ? 'Copied Phone' : 'Copy Phone'}</span>
              </button>
            </div>
          </div>

          {/* Availability Status */}
          <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/60 text-xs text-emerald-800 dark:text-emerald-200 flex items-center gap-3">
            <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <div>
              <p className="font-semibold">Role Fit & Availability:</p>
              <p className="text-[11px] text-emerald-700 dark:text-emerald-300">
                Actively seeking Software Engineering Internships (Summer/Fall 2026/2027) & Full-Stack / GenAI Developer positions.
              </p>
            </div>
          </div>

          {/* Quick Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 text-center">
              <span className="text-xl font-bold text-slate-900 dark:text-white">9.14</span>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">B.Tech IT SGPA</p>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 text-center">
              <span className="text-xl font-bold text-slate-900 dark:text-white">7+</span>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Deployed Projects</p>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 text-center">
              <span className="text-xl font-bold text-slate-900 dark:text-white">2,000+</span>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Civic Schemes</p>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 text-center">
              <span className="text-xl font-bold text-indigo-600 dark:text-indigo-400">ISRO</span>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Hackathon Finalist</p>
            </div>
          </div>

          {/* Top 2 Flagship Projects */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 font-mono">
              Top 2 Engineering Highlights
            </h4>

            {PROJECTS.slice(0, 2).map((proj) => (
              <div
                key={proj.id}
                className="p-4 rounded-xl bg-white dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 flex items-start justify-between gap-4"
              >
                <div>
                  <h5 className="font-bold text-sm text-slate-900 dark:text-white">
                    {proj.title}
                  </h5>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 line-clamp-2">
                    {proj.description}
                  </p>
                  <p className="text-[11px] font-mono text-cyan-600 dark:text-cyan-400 mt-1.5">
                    {proj.techStack.slice(0, 4).join(' · ')}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={proj.liveDemo}
                    target="_blank"
                    rel="noreferrer"
                    className="p-1.5 rounded-lg bg-cyan-50 dark:bg-cyan-950 text-cyan-600 dark:text-cyan-400 hover:bg-cyan-100 transition-colors"
                    title="Live Demo"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={proj.github}
                    target="_blank"
                    rel="noreferrer"
                    className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 transition-colors"
                    title="GitHub Repository"
                  >
                    <Github className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Primary Action Buttons */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-200 dark:border-slate-800">
            <button
              onClick={() => {
                onClose();
                onOpenResume();
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-semibold text-xs shadow-md transition-colors cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              <span>Open ATS Resume View</span>
            </button>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5 text-blue-500" />
                <span>LinkedIn</span>
              </a>

              <a
                href={`mailto:${PERSONAL_INFO.email}?subject=Interview%20Invitation%20for%20Shirsam%20Bhattacharjee`}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-semibold hover:opacity-90 transition-opacity"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Schedule Chat</span>
              </a>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
