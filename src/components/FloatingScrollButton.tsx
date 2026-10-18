'use client';

import React, { useEffect, useState, useRef, useCallback } from 'react';
import { usePathname } from 'next/navigation';
import { ArrowUp } from 'lucide-react';

export default function FloatingScrollButton() {
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(false);
  const [direction, setDirection] = useState<'top' | 'bottom'>('bottom');
  const [progress, setProgress] = useState(0);
  const lastScrollY = useRef(0);

  const updateScrollState = useCallback(() => {
    if (typeof window === 'undefined') return;

    const scrollY = window.scrollY || document.documentElement.scrollTop;
    const clientHeight = window.innerHeight;
    const scrollHeight = document.documentElement.scrollHeight;
    const maxScroll = scrollHeight - clientHeight;

    // If page is not scrollable or very short, hide button
    if (maxScroll <= 80) {
      setIsVisible(false);
      return;
    }

    setIsVisible(true);

    // Calculate scroll progress percentage (0 - 100)
    const currentProgress = Math.min(
      100,
      Math.max(0, Math.round((scrollY / maxScroll) * 100))
    );
    setProgress(currentProgress);

    // Boundary conditions
    const isNearBottom = scrollY + clientHeight >= scrollHeight - 90;
    const isNearTop = scrollY <= 90;

    if (isNearBottom) {
      // Force "to top" when user is already at the bottom
      setDirection('top');
    } else if (isNearTop) {
      // Force "to bottom" when user is at the top
      setDirection('bottom');
    } else {
      // Scroll direction detection with threshold to avoid jitter
      const delta = scrollY - lastScrollY.current;
      if (Math.abs(delta) > 6) {
        if (delta > 0) {
          // Scrolling down -> point down to bottom
          setDirection('bottom');
        } else {
          // Scrolling up -> point up to top
          setDirection('top');
        }
      }
    }

    lastScrollY.current = scrollY;
  }, []);

  useEffect(() => {
    const handleScrollAnim = () => {
      window.requestAnimationFrame(updateScrollState);
    };

    const initialRaf = window.requestAnimationFrame(updateScrollState);

    window.addEventListener('scroll', handleScrollAnim, { passive: true });
    window.addEventListener('resize', updateScrollState, { passive: true });

    // Observe body resizing (e.g. dynamic content loading, expanding accordions)
    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && document.body) {
      resizeObserver = new ResizeObserver(() => {
        updateScrollState();
      });
      resizeObserver.observe(document.body);
    }

    return () => {
      window.cancelAnimationFrame(initialRaf);
      window.removeEventListener('scroll', handleScrollAnim);
      window.removeEventListener('resize', updateScrollState);
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
    };
  }, [updateScrollState]);

  // Recalculate whenever route changes
  useEffect(() => {
    const timer = setTimeout(() => {
      lastScrollY.current = 0;
      updateScrollState();
    }, 100);

    return () => clearTimeout(timer);
  }, [pathname, updateScrollState]);

  const handleScrollClick = () => {
    if (direction === 'top') {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    } else {
      window.scrollTo({
        top: document.documentElement.scrollHeight,
        behavior: 'smooth',
      });
    }
  };

  // Circular progress dimensions
  const size = 52;
  const strokeWidth = 3;
  const radius = (size - strokeWidth * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (circumference * progress) / 100;

  const isPointingDown = direction === 'bottom';
  const label = isPointingDown ? 'Scroll to bottom' : 'Scroll to top';

  return (
    <div
      className={`fixed bottom-5 right-5 z-50 transition-all duration-300 ease-out sm:bottom-7 sm:right-7 ${
        isVisible
          ? 'translate-y-0 opacity-100 pointer-events-auto'
          : 'translate-y-8 opacity-0 pointer-events-none'
      }`}
    >
      <div className="group relative flex items-center justify-center">
        {/* Hover Tooltip */}
        <div
          role="tooltip"
          className="pointer-events-none absolute right-15 hidden whitespace-nowrap rounded-lg border border-slate-700/80 bg-slate-900/95 px-3 py-1.5 text-xs font-semibold text-slate-200 shadow-xl shadow-black/50 backdrop-blur-md transition-all duration-200 group-hover:scale-100 group-hover:opacity-100 sm:flex sm:scale-95 sm:opacity-0 sm:items-center sm:gap-2"
        >
          <span className="text-emerald-400 font-mono text-[11px]">
            {progress}%
          </span>
          <span className="text-slate-300">{label}</span>
          <div className="absolute -right-1 top-1/2 h-2 w-2 -translate-y-1/2 rotate-45 border-r border-t border-slate-700/80 bg-slate-900/95" />
        </div>

        {/* Ambient Glow */}
        <div className="absolute inset-0 rounded-full bg-emerald-500/15 blur-md transition-opacity duration-300 group-hover:bg-emerald-500/30 group-hover:blur-lg" />

        {/* The Action Button */}
        <button
          type="button"
          onClick={handleScrollClick}
          aria-label={label}
          title={label}
          className="relative flex h-13 w-13 items-center justify-center rounded-full border border-slate-700/80 bg-slate-900/90 text-slate-200 shadow-xl shadow-slate-950/60 backdrop-blur-md transition-all duration-300 hover:scale-108 hover:border-emerald-500/60 hover:text-white hover:shadow-emerald-950/50 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 cursor-pointer"
        >
          {/* Circular SVG Scroll Progress Indicator */}
          <svg
            className="absolute inset-0 -rotate-90 pointer-events-none"
            width={size}
            height={size}
          >
            {/* Background Track */}
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              stroke="currentColor"
              strokeWidth={strokeWidth}
              fill="transparent"
              className="text-slate-800/80"
            />
            {/* Progress Stroke */}
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              stroke="url(#scrollGradient)"
              strokeWidth={strokeWidth}
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              fill="transparent"
              className="transition-[stroke-dashoffset] duration-150 ease-out"
            />
            <defs>
              <linearGradient
                id="scrollGradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#34d399" />
                <stop offset="50%" stopColor="#10b981" />
                <stop offset="100%" stopColor="#06b6d4" />
              </linearGradient>
            </defs>
          </svg>

          {/* Animated Arrow Icon */}
          <div
            className={`transform transition-transform duration-300 ease-in-out ${
              isPointingDown ? 'rotate-180 translate-y-0.5' : 'rotate-0 -translate-y-0.5'
            } group-hover:scale-110`}
          >
            <ArrowUp
              className="h-5 w-5 text-emerald-400 transition-colors duration-200 group-hover:text-emerald-300"
              strokeWidth={2.5}
            />
          </div>
        </button>
      </div>
    </div>
  );
}
