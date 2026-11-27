import React, { useEffect } from 'react';
import { X, Download, FileText, ExternalLink, Eye } from 'lucide-react';

export const ResumeModal = ({ isOpen, onClose }) => {
  // Escape key press korle modal close hobe
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const pdfUrl = '/Shirsam_Bhattacharjee_Resume3.pdf';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-4xl h-auto md:h-[88vh] flex flex-col rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header Bar */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/80">
          <div className="flex items-center gap-2 min-w-0">
            <FileText className="w-4 h-4 text-cyan-600 dark:text-cyan-400 shrink-0" />
            <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">
              Resume · Shirsam Bhattacharjee
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* New Tab Button (Desktop & Mobile) */}
            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-200/80 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>New Tab</span>
            </a>

            {/* Direct Download Button */}
            <a
              href={pdfUrl}
              download="Shirsam_Bhattacharjee_Resume.pdf"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-cyan-600 hover:bg-cyan-500 text-white transition-colors shadow-sm"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download</span>
            </a>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors ml-1 cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Desktop PDF Viewer (md and above) */}
        <div className="hidden md:block flex-1 w-full bg-slate-100 dark:bg-slate-950">
          <object
            data={`${pdfUrl}#view=FitH`}
            type="application/pdf"
            className="w-full h-full"
          >
            <iframe
              src={`${pdfUrl}#view=FitH`}
              title="Shirsam Bhattacharjee Resume"
              className="w-full h-full border-none"
            />
          </object>
        </div>

        {/* Mobile Friendly Fallback View (below md) */}
        <div className="flex md:hidden flex-col items-center justify-center text-center px-6 py-12 bg-slate-50/50 dark:bg-slate-900">
          <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-4">
            <FileText className="w-7 h-7 text-cyan-600 dark:text-cyan-400" />
          </div>

          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            Shirsam Bhattacharjee – Resume
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 max-w-xs leading-relaxed">
            Mobile browser-e inline PDF preview support kore na. Niche theke direct PDF-ta khulte ba download korte paro.
          </p>

          <div className="flex flex-col w-full max-w-xs gap-2.5 mt-6">
            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-cyan-600 hover:bg-cyan-500 text-white transition-colors shadow-sm"
            >
              <Eye className="w-4 h-4" />
              <span>View Full PDF</span>
            </a>

            <a
              href={pdfUrl}
              download="Shirsam_Bhattacharjee_Resume.pdf"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};