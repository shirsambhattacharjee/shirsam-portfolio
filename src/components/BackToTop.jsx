import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

export const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const heroElement = document.getElementById('hero');
      let triggerPosition = 450;

      if (heroElement) {
        triggerPosition = heroElement.offsetTop + heroElement.offsetHeight * 0.75;
      }

      const currentScrollY = window.scrollY;
      setIsVisible(currentScrollY > triggerPosition);

      // Calculate scroll progress percentage for circular ring
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = Math.min(Math.max((currentScrollY / totalHeight) * 100, 0), 100);
        setScrollProgress(progress);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (scrollProgress / 100) * circumference;

  return (
    <div
      className={`fixed bottom-6 right-6 z-40 transition-all duration-300 ease-out ${
        isVisible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        title="Scroll back to top"
        className="group relative flex items-center justify-center w-12 h-12 rounded-full bg-white/90 dark:bg-slate-900/90 text-slate-700 dark:text-slate-200 shadow-lg shadow-cyan-500/10 dark:shadow-cyan-950/40 border border-slate-200/90 dark:border-slate-800 backdrop-blur-md hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-cyan-600 dark:hover:text-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 transition-all active:scale-95 cursor-pointer"
      >
        {/* Circular SVG Scroll Progress Ring */}
        <svg
          className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none p-0.5"
          viewBox="0 0 48 48"
        >
          {/* Background track circle */}
          <circle
            cx="24"
            cy="24"
            r={radius}
            className="stroke-slate-200 dark:stroke-slate-800/80"
            strokeWidth="2.5"
            fill="none"
          />
          {/* Active progress stroke */}
          <circle
            cx="24"
            cy="24"
            r={radius}
            className="stroke-cyan-500 transition-all duration-150 ease-out"
            strokeWidth="2.5"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="none"
          />
        </svg>

        {/* Up Arrow Icon */}
        <ArrowUp className="w-5 h-5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:scale-110" />

        {/* Tooltip on hover for desktop */}
        <span className="absolute bottom-full mb-2 hidden sm:group-hover:flex items-center px-2.5 py-1 text-[11px] font-mono font-medium rounded-md bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
          Back to top · {Math.round(scrollProgress)}%
        </span>
      </button>
    </div>
  );
};
