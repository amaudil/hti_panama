import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { useScrollProgress } from '../hooks/useScrollReveal';

interface ScrollToTopButtonProps {
  hidden?: boolean;
}

export const ScrollToTopButton: React.FC<ScrollToTopButtonProps> = ({ hidden = false }) => {
  const [visible, setVisible] = useState(false);
  const progress = useScrollProgress();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 360);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = () => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  const radius = 21;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - progress);
  const isShown = visible && !hidden;

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Volver arriba"
      aria-hidden={!isShown}
      tabIndex={isShown ? 0 : -1}
      title="Volver arriba"
      className={`hidden lg:flex fixed bottom-5 right-6 z-40 w-12 h-12 rounded-full bg-[var(--bg-dock)] backdrop-blur-xl border border-[var(--border-subtle)] shadow-[var(--shadow-dock)] items-center justify-center text-[var(--ink-primary)] hover:text-[var(--accent-emerald)] hover:border-[var(--border-emerald-soft)] hover:-translate-y-1 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-emerald)] ${
        isShown
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <svg
        className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
        viewBox="0 0 48 48"
        aria-hidden="true"
      >
        <circle
          cx="24"
          cy="24"
          r={radius}
          fill="none"
          stroke="var(--border-divider)"
          strokeWidth="1.75"
        />
        <circle
          cx="24"
          cy="24"
          r={radius}
          fill="none"
          stroke="var(--accent-emerald)"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
        />
      </svg>
      <ArrowUp className="relative z-10 w-4.5 h-4.5" strokeWidth={2} />
    </button>
  );
};
