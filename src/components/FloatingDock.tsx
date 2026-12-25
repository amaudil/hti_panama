import React, { useEffect, useState } from 'react';
import {
  ArrowUp,
  Layers,
  Briefcase,
  GraduationCap,
  ArrowUpRight,
} from 'lucide-react';
import type { NavSectionId } from './Header';

interface FloatingDockProps {
  activeSection: NavSectionId;
  hiddenByOverlay: boolean;
  onNavigate: (section: NavSectionId) => void;
  onOpenContact: (topic?: string) => void;
}

const DOCK_ITEMS: {
  id: Extract<NavSectionId, 'inicio' | 'productos' | 'servicios' | 'entrenamiento'>;
  label: string;
  shortLabel: string;
  ariaLabel: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}[] = [
  {
    id: 'inicio',
    label: 'Inicio',
    shortLabel: 'Inicio',
    ariaLabel: 'Ir al inicio y volver arriba',
    icon: ArrowUp,
  },
  {
    id: 'productos',
    label: 'Ecosistema',
    shortLabel: 'Productos',
    ariaLabel: 'Ir a ecosistema y catálogo de productos',
    icon: Layers,
  },
  {
    id: 'servicios',
    label: 'Servicios',
    shortLabel: 'Servicios',
    ariaLabel: 'Ir a servicios y diseño de laboratorios',
    icon: Briefcase,
  },
  {
    id: 'entrenamiento',
    label: 'Entrenamiento',
    shortLabel: 'Cursos',
    ariaLabel: 'Ir a entrenamiento y capacitación',
    icon: GraduationCap,
  },
];

export const FloatingDock: React.FC<FloatingDockProps> = ({
  activeSection,
  hiddenByOverlay,
  onNavigate,
  onOpenContact,
}) => {
  const [footerVisible, setFooterVisible] = useState(false);

  // Hide dock smoothly when the footer (#contacto) enters the viewport
  useEffect(() => {
    const footer = document.getElementById('contacto');
    if (!footer) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setFooterVisible(Boolean(entry?.isIntersecting));
      },
      {
        rootMargin: '0px 0px -24px 0px',
        threshold: 0.04,
      }
    );

    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  const isHidden = hiddenByOverlay || footerVisible;

  const handleSelect = (
    id: Extract<NavSectionId, 'inicio' | 'productos' | 'servicios' | 'entrenamiento'>
  ) => {
    if (id === 'inicio') {
      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      onNavigate('inicio');
      window.scrollTo({
        top: 0,
        behavior: prefersReduced ? 'auto' : 'smooth',
      });
      return;
    }
    onNavigate(id);
  };

  return (
    <div
      aria-hidden={isHidden}
      style={{
        bottom: 'calc(18px + env(safe-area-inset-bottom, 0px))',
      }}
      className={`fixed left-1/2 -translate-x-1/2 z-40 max-w-[calc(100vw-24px)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
        isHidden
          ? 'opacity-0 translate-y-6 scale-[0.96] pointer-events-none'
          : 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
      }`}
    >
      <nav
        aria-label="Navegación rápida inferior"
        className="flex items-center gap-0.5 sm:gap-1 p-1.5 rounded-full bg-[var(--bg-dock)] backdrop-blur-2xl backdrop-saturate-150 border border-[var(--border-subtle)] shadow-[var(--shadow-dock),inset_0_1px_0_rgba(255,255,255,0.68)] dark:shadow-[var(--shadow-dock),inset_0_1px_0_rgba(255,255,255,0.08)]"
      >
        <div className="flex items-center gap-0.5 sm:gap-1">
          {DOCK_ITEMS.map(({ id, label, shortLabel, ariaLabel, icon: Icon }) => {
            const isActive = activeSection === id;
            return (
              <button
                key={id}
                type="button"
                tabIndex={isHidden ? -1 : 0}
                onClick={() => handleSelect(id)}
                aria-label={ariaLabel}
                aria-current={isActive ? 'location' : undefined}
                title={label}
                className={`group relative flex items-center justify-center gap-1.5 h-10 w-10 sm:w-auto sm:px-3 md:px-4 rounded-full text-[13px] md:text-[13.5px] font-medium whitespace-nowrap shrink-0 cursor-pointer transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-emerald)] ${
                  isActive
                    ? 'bg-[var(--bg-dock-active)] text-[var(--ink-primary)] ring-1 ring-inset ring-[var(--border-emerald-soft)]'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-black/[0.045] dark:hover:bg-white/[0.06]'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                    isActive
                      ? 'text-[var(--accent-emerald)]'
                      : 'text-current group-hover:scale-105'
                  }`}
                  strokeWidth={isActive ? 2.1 : 1.75}
                />
                <span className="hidden sm:inline md:hidden">{shortLabel}</span>
                <span className="hidden md:inline">{label}</span>
              </button>
            );
          })}
        </div>

        <span
          aria-hidden="true"
          className="mx-1 sm:mx-1.5 h-5 w-px bg-[var(--border-strong)] shrink-0"
        />

        <button
          type="button"
          tabIndex={isHidden ? -1 : 0}
          onClick={() => onOpenContact('Asesoría con experto')}
          className="group inline-flex items-center justify-center gap-1.5 h-10 px-3.5 sm:px-4 md:px-5 rounded-full bg-[var(--accent-cta-bg)] text-[var(--accent-cta-ink)] text-[12.5px] sm:text-[13px] md:text-[13.5px] font-semibold hover:bg-[var(--accent-cta-hover)] active:scale-[0.98] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-emerald)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-canvas)]"
        >
          <span className="hidden md:inline">Contactar experto</span>
          <span className="md:hidden">Contactar</span>
          <ArrowUpRight
            className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            strokeWidth={2.2}
          />
        </button>
      </nav>
    </div>
  );
};
