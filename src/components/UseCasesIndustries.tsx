import React, { useState } from 'react';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import {
  USE_CASE_TABS,
  USE_CASES,
  INDUSTRY_TABS,
  INDUSTRIES,
  type UseCaseCategory,
  type IndustryCategory,
  type BrandId,
} from '../data/forensicData';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface UseCasesIndustriesProps {
  onInspectBrand: (brandId: BrandId) => void;
  onRequestEvaluation: (topic: string) => void;
}

const LAB_IMAGE_SRC = '/src/assets/images/forensic_lab_detail_1797726925095.jpg';

export const UseCasesIndustries: React.FC<UseCasesIndustriesProps> = ({
  onInspectBrand,
  onRequestEvaluation,
}) => {
  const [activeUseCase, setActiveUseCase] = useState<UseCaseCategory>('kyc');
  const [activeIndustry, setActiveIndustry] = useState<IndustryCategory>('gobierno');
  const [labImgError, setLabImgError] = useState(false);

  const headingReveal = useScrollReveal<HTMLDivElement>();
  const leftReveal = useScrollReveal<HTMLDivElement>(0.1);
  const rightReveal = useScrollReveal<HTMLDivElement>(0.1);
  const bannerReveal = useScrollReveal<HTMLDivElement>(0.15);

  const visibleUseCases = USE_CASES.filter((item) => item.category === activeUseCase);
  const visibleIndustries = INDUSTRIES.filter((item) => item.category === activeIndustry);

  return (
    <section className="relative w-full py-24 sm:py-32 border-t border-[var(--border-divider)] bg-[var(--bg-canvas)] transition-colors duration-300">
      <div className="page-container">
        <div
          ref={headingReveal.ref}
          className={`max-w-[820px] mb-14 sm:mb-16 reveal-base ${headingReveal.isVisible ? 'reveal-visible' : ''}`}
        >
          <div className="type-eyebrow text-[var(--eyebrow-emerald)] mb-4">
            Cobertura Operativa
          </div>
          <h2 className="type-h2 font-semibold text-[var(--ink-primary)]">
            Casos de uso e industrias bajo rigor normativo
          </h2>
          <p className="mt-5 type-lead font-medium text-[var(--ink-secondary)] max-w-[48ch] text-pretty">
            Explore escenarios específicos y sectores regulados mediante los selectores por dominio.
          </p>
        </div>

        {/* Two full-width fluid glass columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 xl:gap-8 items-stretch">
          {/* Column 1: Casos de uso */}
          <div
            id="casos"
            ref={leftReveal.ref}
            className={`flex flex-col rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--border-emerald-soft)] transition-colors duration-300 shadow-[var(--shadow-card)] p-7 sm:p-9 xl:p-10 scroll-mt-24 reveal-base ${
              leftReveal.isVisible ? 'reveal-visible' : ''
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[var(--border-divider)]">
              <div>
                <h3 className="text-[clamp(1.48rem,1.9vw,1.8rem)] font-semibold tracking-[-0.015em] text-[var(--ink-primary)]">
                  Casos de uso
                </h3>
                <p className="text-base font-medium text-[var(--ink-secondary)] mt-1">
                  Escenarios críticos de verificación y respuesta
                </p>
              </div>
              <span className="font-mono text-[12px] text-[var(--ink-subtle)] whitespace-nowrap shrink-0">
                4 dominios
              </span>
            </div>

            <div
              role="tablist"
              aria-label="Filtrar casos de uso"
              className="mt-6 flex flex-wrap gap-1.5 p-1.5 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-subtle)]"
            >
              {USE_CASE_TABS.map((tab) => {
                const active = activeUseCase === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveUseCase(tab.id)}
                    className={`flex-1 min-w-[90px] px-3.5 py-2.5 rounded-lg text-[13.5px] font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-emerald)] ${
                      active
                        ? 'bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-[inset_0_0_0_1px_var(--border-emerald-soft)]'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div key={activeUseCase} className="mt-7 flex-1 divide-y divide-[var(--border-divider)] animate-tab-fade">
              {visibleUseCases.map((item) => (
                <article key={item.id} className="py-6 first:pt-1 last:pb-1 group">
                  <div className="flex items-center gap-2.5 font-mono text-[12px] text-[var(--ink-muted)]">
                    <span className="text-[var(--accent-emerald)] tabular-nums">{item.code}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.standard}</span>
                  </div>
                  <h4 className="mt-2.5 text-[clamp(1.2rem,1.45vw,1.38rem)] font-semibold text-[var(--ink-primary)] leading-[1.28]">
                    {item.title}
                  </h4>
                  <p className="mt-2.5 type-body text-[var(--ink-secondary)]">
                    {item.description}
                  </p>
                  <p className="mt-3 text-[15px] leading-relaxed text-[var(--ink-primary)] opacity-85">
                    {item.outcome}
                  </p>
                  <div className="mt-4 flex items-center gap-6">
                    <button
                      type="button"
                      onClick={() => onInspectBrand(item.relatedBrandId)}
                      className="inline-flex items-center gap-1.5 text-sm sm:text-base font-semibold text-[var(--accent-emerald)] hover:opacity-80 transition-opacity whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-emerald)] rounded"
                    >
                      <span>Ver {item.relatedBrandName}</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2.1} />
                    </button>
                    <button
                      type="button"
                      onClick={() => onRequestEvaluation(`Caso de uso: ${item.title}`)}
                      className="text-sm sm:text-[15px] font-medium text-[var(--ink-muted)] hover:text-[var(--ink-primary)] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-emerald)] rounded"
                    >
                      Consultar escenario
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Column 2: Industrias */}
          <div
            id="industrias"
            ref={rightReveal.ref}
            style={{ transitionDelay: '100ms' }}
            className={`flex flex-col rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent-cyan)] transition-colors duration-300 shadow-[var(--shadow-card)] p-7 sm:p-9 xl:p-10 scroll-mt-24 reveal-base ${
              rightReveal.isVisible ? 'reveal-visible' : ''
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[var(--border-divider)]">
              <div>
                <h3 className="text-[clamp(1.48rem,1.9vw,1.8rem)] font-semibold tracking-[-0.015em] text-[var(--ink-primary)]">
                  Industrias
                </h3>
                <p className="text-base font-medium text-[var(--ink-secondary)] mt-1">
                  Arquitecturas adaptadas a cada mandato sectorial
                </p>
              </div>
              <span className="font-mono text-[12px] text-[var(--ink-subtle)] whitespace-nowrap shrink-0">
                4 sectores
              </span>
            </div>

            <div
              role="tablist"
              aria-label="Filtrar industrias"
              className="mt-6 flex flex-wrap gap-1.5 p-1.5 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-subtle)]"
            >
              {INDUSTRY_TABS.map((tab) => {
                const active = activeIndustry === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveIndustry(tab.id)}
                    className={`flex-1 min-w-[90px] px-3.5 py-2.5 rounded-lg text-[13.5px] font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cyan)] ${
                      active
                        ? 'bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-[inset_0_0_0_1px_var(--accent-cyan)]'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div key={activeIndustry} className="mt-7 flex-1 divide-y divide-[var(--border-divider)] animate-tab-fade">
              {visibleIndustries.map((item) => (
                <article key={item.id} className="py-6 first:pt-1 last:pb-1 group">
                  <div className="flex items-center gap-2.5 font-mono text-[12px] text-[var(--ink-muted)]">
                    <span className="text-[var(--accent-cyan)] tabular-nums">{item.code}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.compliance}</span>
                  </div>
                  <h4 className="mt-2.5 text-[clamp(1.2rem,1.45vw,1.38rem)] font-semibold text-[var(--ink-primary)] leading-[1.28]">
                    {item.title}
                  </h4>
                  <p className="mt-2.5 type-body text-[var(--ink-secondary)]">
                    {item.description}
                  </p>
                  <p className="mt-3 text-[15px] leading-relaxed text-[var(--ink-primary)] opacity-85">
                    {item.mandate}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onInspectBrand(item.recommendedBrandIds[0])}
                      className="inline-flex items-center gap-1.5 text-sm sm:text-base font-semibold text-[var(--accent-cyan)] hover:opacity-80 transition-opacity whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cyan)] rounded"
                    >
                      <span>Explorar suite</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2.1} />
                    </button>
                    <span className="font-mono text-[12px] text-[var(--ink-subtle)]">
                      {item.recommendedLabel}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Full-width Architectural Lab Visual Band (always crisp dark photo with measured dark scrim) */}
        <div
          ref={bannerReveal.ref}
          className={`mt-12 relative rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[#070b08] shadow-[var(--shadow-dock)] group reveal-base ${
            bannerReveal.isVisible ? 'reveal-visible' : ''
          }`}
        >
          <div className="relative min-h-[320px] sm:h-[350px] w-full overflow-hidden">
            {!labImgError ? (
              <img
                src={LAB_IMAGE_SRC}
                alt="Infraestructura de laboratorio forense digital institucional"
                referrerPolicy="no-referrer"
                onError={() => setLabImgError(true)}
                className="w-full h-full object-cover object-center opacity-80 transition-transform duration-700 ease-out group-hover:scale-105"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-r from-[#08120c] via-[#0c1710] to-[#08120c] flex items-center justify-center">
                <ShieldCheck className="w-14 h-14 text-[#22c55e]/50" strokeWidth={1.2} />
              </div>
            )}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#050806]/95 via-[#050806]/74 to-[#050806]/30"
            />
            <div className="absolute inset-0 flex flex-col justify-center py-8 px-7 sm:px-12 lg:px-14 max-w-[780px]">
              <div className="type-eyebrow text-[#4ade80]">
                Implementación Llave en Mano
              </div>
              <h3 className="mt-2.5 text-[clamp(1.6rem,2.7vw,2.6rem)] font-semibold tracking-[-0.015em] leading-[1.16] text-[#f1f5f2]">
                Diseño, dotación y transferencia técnica para laboratorios forenses
              </h3>
              <p className="mt-3.5 text-[clamp(1rem,1.35vw,1.28rem)] font-medium leading-relaxed text-[#d7e1db] max-w-[54ch] text-pretty">
                Acompañamos desde la arquitectura del laboratorio y licenciamiento oficial hasta la capacitación acreditada de peritos y soporte continuo en Panamá.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
