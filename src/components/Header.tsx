import React, { useEffect, useState } from 'react';
import {
  Search,
  ArrowUpRight,
  Menu,
  X,
  Home,
  Layers,
  Briefcase,
  GraduationCap,
  Building2,
  Mail,
  Sun,
  Moon,
} from 'lucide-react';
import { HtiLogo } from './BrandMark';
import { useScrollProgress } from '../hooks/useScrollReveal';
import type { ThemeMode } from '../hooks/useTheme';

export type NavSectionId =
  | 'inicio'
  | 'productos'
  | 'servicios'
  | 'entrenamiento'
  | 'clientes'
  | 'contacto';

interface HeaderProps {
  activeSection: NavSectionId;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onNavigate: (section: NavSectionId) => void;
  onOpenSearch: () => void;
  onOpenContact: (topic?: string) => void;
  onMobileMenuChange?: (open: boolean) => void;
}

const NAV_ITEMS: {
  id: NavSectionId;
  label: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}[] = [
  { id: 'inicio', label: 'Inicio', icon: Home },
  { id: 'productos', label: 'Productos', icon: Layers },
  { id: 'servicios', label: 'Servicios', icon: Briefcase },
  { id: 'entrenamiento', label: 'Entrenamiento', icon: GraduationCap },
  { id: 'clientes', label: 'Clientes', icon: Building2 },
  { id: 'contacto', label: 'Contacto', icon: Mail },
];

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  theme,
  onToggleTheme,
  onNavigate,
  onOpenSearch,
  onOpenContact,
  onMobileMenuChange,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const scrollProgress = useScrollProgress();

  useEffect(() => {
    onMobileMenuChange?.(mobileMenuOpen);
  }, [mobileMenuOpen, onMobileMenuChange]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: NavSectionId) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 overflow-x-clip transition-all duration-300 ${
        scrolled || mobileMenuOpen
          ? 'bg-[var(--bg-header-scrolled)] backdrop-blur-xl border-b border-[var(--border-subtle)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="page-container h-[68px] sm:h-[82px] flex items-center justify-between gap-2 sm:gap-4 lg:gap-6 min-w-0">
        {/* Zone 1: Geometric HTI Brand */}
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('inicio');
          }}
          aria-label="HTI Panamá — Inicio"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-emerald)] rounded-md py-1 shrink-0 min-w-0"
        >
          <HtiLogo />
        </a>

        {/* Zone 2: Top Navigation Menu styled as the translucent glass dock (desktop lg+) */}
        <nav
          aria-label="Navegación principal"
          className="hidden lg:flex items-center gap-0.5 xl:gap-1 p-1 xl:p-1.5 rounded-2xl bg-[var(--bg-dock)] backdrop-blur-xl border border-[var(--border-subtle)] shadow-[var(--shadow-dock)] shrink-0"
        >
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const isActive = activeSection === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleNavClick(id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative flex items-center justify-center gap-1.5 xl:gap-2 h-9 xl:h-10 px-2.5 xl:px-3.5 2xl:px-4 rounded-xl text-[12.5px] xl:text-[13px] 2xl:text-[13.5px] font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-emerald)] ${
                  isActive
                    ? 'bg-[var(--bg-dock-active)] text-[var(--ink-primary)] shadow-[inset_0_0_0_1px_var(--border-emerald-soft)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:bg-black/[0.04] dark:hover:bg-white/[0.04]'
                }`}
              >
                <Icon
                  className={`w-3.5 h-3.5 xl:w-4 xl:h-4 shrink-0 ${
                    isActive ? 'text-[var(--accent-emerald)]' : 'text-current'
                  }`}
                  strokeWidth={1.75}
                />
                <span>{label}</span>
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Theme toggle + Search + Primary CTA + Mobile menu toggle */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0 min-w-0">
          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-[var(--bg-dock)] border border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-emerald)]"
            aria-label={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            title={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 shrink-0" strokeWidth={1.8} />
            ) : (
              <Moon className="w-4 h-4 shrink-0" strokeWidth={1.8} />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-[var(--bg-dock)] border border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-emerald)]"
            aria-label="Buscar marcas, productos o casos de uso"
            title="Buscar (/)"
          >
            <Search className="w-4 h-4 shrink-0" strokeWidth={1.8} />
          </button>

          <button
            type="button"
            onClick={() => onOpenContact('Asesoría con experto')}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:px-5 sm:py-2.5 sm:text-sm rounded-lg bg-[var(--accent-cta-bg)] text-[var(--accent-cta-ink)] font-semibold shadow-sm hover:bg-[var(--accent-cta-hover)] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-emerald)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-canvas)]"
          >
            <span className="hidden sm:inline">Contactar experto</span>
            <span className="sm:hidden">Contactar</span>
            <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" strokeWidth={2.25} />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="flex lg:hidden items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-[var(--bg-dock)] border border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-emerald)]"
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-4 h-4 shrink-0" /> : <Menu className="w-4 h-4 shrink-0" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down drawer matching dock aesthetic with quick search & theme actions */}
      {mobileMenuOpen && (
        <nav
          aria-label="Navegación móvil"
          className="lg:hidden border-t border-[var(--border-subtle)] bg-[var(--bg-header-scrolled)] backdrop-blur-xl px-4 py-4 animate-tab-fade"
        >
          <div className="p-1.5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-dock)] flex flex-col gap-1">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
              const isActive = activeSection === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleNavClick(id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-[14.5px] font-medium transition-all duration-150 cursor-pointer ${
                    isActive
                      ? 'bg-[var(--bg-dock-active)] text-[var(--ink-primary)] shadow-[inset_0_0_0_1px_var(--border-emerald-soft)]'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:bg-black/[0.04] dark:hover:bg-white/[0.04]'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isActive ? 'text-[var(--accent-emerald)]' : 'text-current'
                    }`}
                    strokeWidth={1.75}
                  />
                  <span>{label}</span>
                </button>
              );
            })}

            <div className="mt-1 pt-2 border-t border-[var(--border-divider)] grid grid-cols-2 gap-1.5 px-1 pb-1">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenSearch();
                }}
                className="flex items-center justify-center gap-2 h-10 px-3 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-subtle)] text-[13px] font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
              >
                <Search className="w-3.5 h-3.5 shrink-0" strokeWidth={1.8} />
                <span>Buscar</span>
              </button>

              <button
                type="button"
                onClick={onToggleTheme}
                className="flex items-center justify-center gap-2 h-10 px-3 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-subtle)] text-[13px] font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="w-3.5 h-3.5 shrink-0" strokeWidth={1.8} />
                    <span>Modo claro</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5 shrink-0" strokeWidth={1.8} />
                    <span>Modo oscuro</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </nav>
      )}

      {/* Subtle scroll progress hairline */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[var(--border-divider)] overflow-hidden"
      >
        <div
          className="h-full w-full bg-gradient-to-r from-[#16a34a] via-[#22c55e] to-[#38bdf8] origin-left transition-transform duration-75"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>
    </header>
  );
};
