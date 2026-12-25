import React from 'react';
import { ArrowRight, MessageSquare, Mail, MapPin, Phone } from 'lucide-react';
import { HtiLogo, Iso9001Seal } from './BrandMark';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface ClosingFooterProps {
  onRequestEvaluation: (topic?: string) => void;
  onOpenLegal: (tab: 'aviso' | 'privacidad' | 'calidad') => void;
  onNavigateSection: (
    id: 'inicio' | 'productos' | 'servicios' | 'entrenamiento' | 'clientes'
  ) => void;
}

export const ClosingFooter: React.FC<ClosingFooterProps> = ({
  onRequestEvaluation,
  onOpenLegal,
  onNavigateSection,
}) => {
  const ctaReveal = useScrollReveal<HTMLDivElement>();

  return (
    <footer
      id="contacto"
      className="relative w-full border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] pt-24 sm:pt-32 pb-16 overflow-hidden scroll-mt-16 transition-colors duration-300"
    >
      {/* Restrained breathing ambient glow behind closing CTA */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[340px] bg-[#22c55e]/[0.09] dark:bg-[#22c55e]/[0.08] blur-[140px] rounded-full animate-glow-breathe"
      />

      <div className="relative z-10 page-container">
        {/* Institutional CTA block */}
        <div
          ref={ctaReveal.ref}
          className={`rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] p-8 sm:p-12 lg:p-16 flex flex-col lg:flex-row lg:items-center justify-between gap-10 reveal-base ${
            ctaReveal.isVisible ? 'reveal-visible' : ''
          }`}
        >
          <div className="max-w-[700px]">
            <div className="type-eyebrow text-[var(--eyebrow-emerald)] mb-4">
              Evaluación Institucional
            </div>
            <h2 className="type-h2 font-semibold text-[var(--ink-primary)]">
              Descubre Soluciones de Inteligencia Forense Digital
            </h2>
            <p className="mt-5 type-lead font-medium text-[var(--ink-secondary)] max-w-[46ch] text-pretty">
              Coordine una demostración técnica confidencial o solicite el dimensionamiento de su laboratorio forense, verificación documental o inteligencia en Dark Web.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onRequestEvaluation('Evaluación institucional integral')}
                className="group inline-flex items-center gap-2.5 px-6 py-3 sm:px-7 sm:py-3.5 rounded-xl bg-[var(--accent-cta-bg)] text-[var(--accent-cta-ink)] text-sm sm:text-base font-semibold hover:bg-[var(--accent-cta-hover)] hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-emerald)]"
              >
                <span>Solicitar evaluación</span>
                <ArrowRight className="w-4.5 h-4.5 transition-transform duration-200 group-hover:translate-x-1 shrink-0" strokeWidth={2.2} />
              </button>

              <a
                href="https://wa.me/5073094200?text=Hola%2C%20deseo%20soporte%20o%20informaci%C3%B3n%20sobre%20soluciones%20forenses%20de%20HTI%20Panam%C3%A1."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3 sm:px-7 sm:py-3.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-inset)] text-[var(--ink-primary)] text-sm sm:text-base font-semibold hover:border-[var(--border-emerald-soft)] hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-emerald)]"
              >
                <MessageSquare className="w-4.5 h-4.5 text-[var(--accent-emerald)] shrink-0" strokeWidth={1.9} />
                <span>Soporte por WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="lg:text-right shrink-0 flex flex-col items-start lg:items-end gap-4">
            <Iso9001Seal />
            <div className="text-[13.5px] text-[var(--ink-muted)] max-w-[300px] leading-[1.55]">
              Compromiso de confidencialidad, trazabilidad documental y mejora continua en cada despliegue.
            </div>
          </div>
        </div>

        {/* Footer directory & contact details */}
        <div className="mt-16 pt-12 border-t border-[var(--border-subtle)] grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <HtiLogo />
            <p className="mt-4 type-body text-[var(--ink-secondary)] max-w-[42ch]">
              Tecnología que se convierte en Evidencia. Soluciones especializadas en ciencia forense digital e inteligencia aplicada para Panamá y la región.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-[15.5px] font-semibold text-[var(--ink-primary)] mb-4">Navegación</h3>
            <ul className="space-y-3 text-[15.5px] text-[var(--ink-secondary)]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('inicio')}
                  className="hover:text-[var(--ink-primary)] transition-colors cursor-pointer"
                >
                  Inicio
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('productos')}
                  className="hover:text-[var(--ink-primary)] transition-colors cursor-pointer"
                >
                  Productos
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('servicios')}
                  className="hover:text-[var(--ink-primary)] transition-colors cursor-pointer"
                >
                  Servicios
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('entrenamiento')}
                  className="hover:text-[var(--ink-primary)] transition-colors cursor-pointer"
                >
                  Entrenamiento
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('clientes')}
                  className="hover:text-[var(--ink-primary)] transition-colors cursor-pointer"
                >
                  Clientes
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-[15.5px] font-semibold text-[var(--ink-primary)] mb-4">Contacto Directo</h3>
            <ul className="space-y-3.5 text-[15.5px] text-[var(--ink-secondary)]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4.5 h-4.5 text-[var(--accent-emerald)] mt-0.5 shrink-0" strokeWidth={1.7} />
                <span>Punta Pacífica, Torre de las Américas, Ciudad de Panamá</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4.5 h-4.5 text-[var(--accent-emerald)] shrink-0" strokeWidth={1.7} />
                <a href="tel:+5073094200" className="hover:text-[var(--ink-primary)] transition-colors tabular-nums">
                  +507 309-4200
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4.5 h-4.5 text-[var(--accent-emerald)] shrink-0" strokeWidth={1.7} />
                <a href="mailto:contacto@htipanama.com" className="hover:text-[var(--ink-primary)] transition-colors">
                  contacto@htipanama.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Sober legal bar */}
        <div className="mt-12 pt-6 border-t border-[var(--border-divider)] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[13.5px] text-[var(--ink-muted)]">
          <p>© {new Date().getFullYear()} HTI Panamá. Todos los derechos reservados.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <button
              type="button"
              onClick={() => onOpenLegal('aviso')}
              className="hover:text-[var(--ink-primary)] transition-colors cursor-pointer"
            >
              Aviso legal
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('privacidad')}
              className="hover:text-[var(--ink-primary)] transition-colors cursor-pointer"
            >
              Privacidad
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('calidad')}
              className="hover:text-[var(--ink-primary)] transition-colors cursor-pointer"
            >
              Política ISO 9001
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
