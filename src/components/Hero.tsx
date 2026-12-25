import React, { useEffect, useState } from 'react';
import { ArrowRight, ChevronDown, ShieldCheck } from 'lucide-react';

interface HeroProps {
  onRequestEvaluation: () => void;
  onViewProducts: () => void;
}

const HERO_SPHERE_SRC = '/src/assets/images/hero_forensic_sphere_1797726922934.jpg';

const MARQUEE_ITEMS = [
  'Cellebrite',
  'ISO 9001:2015',
  'Regula',
  'ISO/IEC 27037',
  'Digital Intelligence',
  'ICAO 9303',
  'Neurotechnology',
  'SHA-256 Verificable',
  'FARO',
  'NIST MINEX',
  'Searchlight Cyber',
  'ASTM E2807',
];

export const Hero: React.FC<HeroProps> = ({ onRequestEvaluation, onViewProducts }) => {
  const [imageError, setImageError] = useState(false);
  const [parallaxY, setParallaxY] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 900);
        setParallaxY(y * 0.14);
        rafId = 0;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="inicio"
      className="relative min-h-[100svh] w-full flex flex-col justify-between pt-[76px] sm:pt-[98px] overflow-hidden bg-[var(--bg-canvas)] transition-colors duration-300"
    >
      {/* Subtle architectural grid & breathing ambient emerald/cyan glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 forensic-grid-bg [mask-image:radial-gradient(ellipse_75%_65%_at_65%_42%,#000_25%,transparent_85%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[12%] right-[6%] w-[640px] h-[640px] rounded-full bg-[#22c55e]/[0.12] dark:bg-[#22c55e]/[0.1] blur-[140px] animate-glow-breathe"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[16%] right-[24%] w-[360px] h-[360px] rounded-full bg-[#0284c7]/[0.08] dark:bg-[#38bdf8]/[0.07] blur-[120px] animate-glow-breathe"
        style={{ animationDelay: '2.5s' }}
      />

      <div className="relative z-10 w-full flex-1 flex items-center py-6 sm:py-10 lg:py-14">
        <div className="page-container grid grid-cols-1 lg:grid-cols-[1.22fr_0.78fr] gap-8 sm:gap-12 lg:gap-10 xl:gap-14 items-center">
          {/* Left narrative column */}
          <div className="min-w-0">
            <div
              className="type-eyebrow flex flex-wrap items-center gap-x-3 gap-y-1 text-[var(--ink-secondary)] mb-5 sm:mb-7 animate-hero-rise"
              style={{ animationDelay: '40ms' }}
            >
              <span className="text-[var(--eyebrow-emerald)]">Ciencia Forense Digital</span>
              <span aria-hidden="true" className="text-[var(--ink-muted)]">·</span>
              <span>Ciudad de Panamá</span>
            </div>

            <h1
              className="type-hero font-semibold text-[var(--ink-primary)] max-w-[15ch] animate-hero-rise"
              style={{ animationDelay: '120ms' }}
            >
              Tecnología que se convierte en Evidencia
            </h1>

            <p
              className="mt-5 sm:mt-7 type-lead text-[var(--ink-secondary)] max-w-[54ch] animate-hero-rise"
              style={{ animationDelay: '220ms' }}
            >
              Equipamos a gobiernos, instituciones financieras, laboratorios forenses y equipos de seguridad corporativa con plataformas líderes de extracción, verificación documental, biometría e inteligencia digital.
            </p>

            <div
              className="mt-7 sm:mt-10 flex flex-wrap items-center gap-3.5 sm:gap-4 animate-hero-rise"
              style={{ animationDelay: '320ms' }}
            >
              <button
                type="button"
                onClick={onRequestEvaluation}
                className="group inline-flex items-center gap-2.5 px-6 py-3 sm:px-7 sm:py-3.5 rounded-xl bg-[var(--accent-cta-bg)] text-[var(--accent-cta-ink)] text-sm sm:text-base font-semibold hover:bg-[var(--accent-cta-hover)] hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-emerald)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-canvas)]"
              >
                <span>Solicitar evaluación</span>
                <ArrowRight
                  className="w-4.5 h-4.5 transition-transform duration-200 group-hover:translate-x-1 shrink-0"
                  strokeWidth={2.2}
                />
              </button>

              <button
                type="button"
                onClick={onViewProducts}
                className="inline-flex items-center gap-2 px-6 py-3 sm:px-7 sm:py-3.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] text-sm sm:text-base font-semibold hover:border-[var(--border-emerald-soft)] hover:-translate-y-0.5 transition-all duration-200 shadow-[var(--shadow-card)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-emerald)]"
              >
                <span>Ver productos</span>
                <ChevronDown className="w-4.5 h-4.5 text-[var(--ink-muted)] shrink-0" strokeWidth={2} />
              </button>
            </div>
          </div>

          {/* Right precision 3D sculpture column with orbital motion & scroll parallax */}
          <div className="flex items-center justify-center lg:justify-end relative">
            <div
              className="relative w-full max-w-[440px] sm:max-w-[480px] lg:max-w-[520px] xl:max-w-[580px] aspect-square flex items-center justify-center will-change-transform"
              style={{ transform: `translate3d(0, ${parallaxY}px, 0)` }}
            >
              {/* Discreet emerald ambient halo behind sphere (visible on both light and dark) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-[10%] rounded-full bg-[#22c55e]/[0.16] dark:bg-[#22c55e]/[0.12] blur-[54px] animate-glow-breathe"
              />

              {/* Slow rotating calibration rings */}
              <div
                aria-hidden="true"
                className="absolute inset-[1%] rounded-full border border-[var(--border-subtle)] animate-orbit-slow"
              >
                <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#22c55e]/80 shadow-[0_0_12px_rgba(34,197,94,0.7)]" />
              </div>
              <div
                aria-hidden="true"
                className="absolute inset-[8%] rounded-full border border-[var(--border-emerald-soft)] border-dashed animate-orbit-reverse"
              >
                <span className="absolute bottom-[14%] -right-1 w-1.5 h-1.5 rounded-full bg-[#0ea5e9]/85 dark:bg-[#38bdf8]/85 shadow-[0_0_10px_rgba(56,189,248,0.8)]" />
              </div>

              {!imageError ? (
                <div className="relative z-10 w-[82%] h-[82%] animate-float-slow">
                  {/* Light mode: crop tightly past the image's black padding with scale-[1.168] and float with soft shadow only (zero black ring). Dark mode: seamless radial blend intact. */}
                  <div className="w-full h-full rounded-full overflow-hidden bg-transparent shadow-[0_28px_64px_-12px_rgba(11,22,16,0.34),0_0_48px_rgba(34,197,94,0.18)] dark:shadow-none">
                    <img
                      src={HERO_SPHERE_SRC}
                      alt="Escultura tridimensional de precisión representando trazabilidad forense y evidencia digital"
                      referrerPolicy="no-referrer"
                      onError={() => setImageError(true)}
                      className="w-full h-full object-cover rounded-full scale-[1.168] dark:scale-[1.08] dark:sphere-radial-mask dark:mix-blend-lighten select-none"
                    />
                  </div>
                </div>
              ) : (
                <div className="relative z-10 w-[82%] h-[82%] rounded-full bg-gradient-to-br from-[#0e1a13] via-[#090e0b] to-[#050806] border border-[#22c55e]/25 flex flex-col items-center justify-center text-center p-8 animate-float-slow">
                  <ShieldCheck className="w-14 h-14 text-[#22c55e] mb-3" strokeWidth={1.3} />
                  <span className="font-mono text-[12px] tracking-[0.06em] text-[#8f9f96]">
                    HTI Panamá · Evidencia Digital
                  </span>
                </div>
              )}

              {/* Precision coordinate callouts */}
              <div
                aria-hidden="true"
                className="hidden sm:flex items-center gap-2.5 absolute top-[9%] -left-[4%] font-mono text-[11px] tracking-[0.05em] text-[var(--ink-muted)]"
              >
                <span className="w-5 h-px bg-[var(--accent-emerald)] opacity-75" />
                <span>SHA-256 · Trazable</span>
              </div>
              <div
                aria-hidden="true"
                className="hidden sm:flex items-center gap-2.5 absolute bottom-[9%] -right-[2%] font-mono text-[11px] tracking-[0.05em] text-[var(--ink-muted)]"
              >
                <span>ISO/IEC 27037</span>
                <span className="w-5 h-px bg-[var(--accent-cyan)] opacity-75" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width slow-gliding partner & standards ticker */}
      <div className="relative z-10 w-full border-t border-[var(--border-subtle)] bg-[var(--bg-marquee)] backdrop-blur-sm overflow-hidden py-5">
        <div className="flex w-max animate-marquee">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div
              key={`${item}-${idx}`}
              className="flex items-center gap-8 px-8 font-mono text-[13px] sm:text-[14px] tracking-[0.05em] whitespace-nowrap shrink-0"
            >
              <span
                className={
                  idx % 2 === 0
                    ? 'text-[var(--ink-secondary)]'
                    : 'text-[var(--accent-emerald)]'
                }
              >
                {item}
              </span>
              <span aria-hidden="true" className="text-[var(--ink-subtle)] opacity-45">
                /
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
