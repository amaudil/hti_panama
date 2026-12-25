import React, { useState } from 'react';
import { ScanSearch, SlidersHorizontal, ShieldCheck } from 'lucide-react';
import { CORE_FEATURES } from '../data/forensicData';
import { useScrollReveal } from '../hooks/useScrollReveal';

const FEATURE_ICONS = [ScanSearch, SlidersHorizontal, ShieldCheck];
const PRISM_IMAGE_SRC = '/src/assets/images/chain_of_custody_glass_1797726924873.jpg';

export const CoreFeatures: React.FC = () => {
  const [imgError, setImgError] = useState(false);
  const topReveal = useScrollReveal<HTMLDivElement>();
  const gridReveal = useScrollReveal<HTMLDivElement>(0.12);

  return (
    <section className="relative w-full py-24 sm:py-32 border-t border-[var(--border-divider)] bg-[var(--bg-canvas)] transition-colors duration-300">
      <div className="page-container">
        <div
          ref={topReveal.ref}
          className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 reveal-base ${
            topReveal.isVisible ? 'reveal-visible' : ''
          }`}
        >
          <div className="lg:col-span-6">
            <div className="type-eyebrow text-[var(--eyebrow-emerald)] mb-4">
              Arquitectura de Precisión
            </div>
            <h2 className="type-h2 font-semibold text-[var(--ink-primary)]">
              Estándares diseñados para evidencia admisible
            </h2>
          </div>
          <div className="lg:col-span-6 flex lg:justify-end">
            <div className="group w-full max-w-[540px] h-[132px] sm:h-[148px] rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-[#070b08] shadow-[var(--shadow-card)]">
              {!imgError ? (
                <img
                  src={PRISM_IMAGE_SRC}
                  alt="Prismas ópticos simbolizando integridad y cadena de custodia digital"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-center opacity-90 transition-transform duration-700 ease-out group-hover:scale-105"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-r from-[#07110b] via-[#0c1a12] to-[#07110b] flex items-center justify-center">
                  <ShieldCheck className="w-10 h-10 text-[#22c55e]/60" strokeWidth={1.3} />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 3 horizontal architectural columns */}
        <div
          ref={gridReveal.ref}
          className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 xl:gap-16"
        >
          {CORE_FEATURES.map((feature, index) => {
            const Icon = FEATURE_ICONS[index];
            return (
              <div
                key={feature.id}
                style={{ transitionDelay: `${index * 90}ms` }}
                className={`group pt-8 border-t border-[var(--border-strong)] hover:border-[var(--accent-emerald)] transition-colors duration-300 flex flex-col justify-between reveal-base ${
                  gridReveal.isVisible ? 'reveal-visible' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-7">
                    <div className="w-12 h-12 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--accent-emerald)] shadow-[var(--shadow-card)] group-hover:-translate-y-0.5 group-hover:border-[var(--border-emerald-soft)] transition-all duration-200">
                      <Icon className="w-5.5 h-5.5" strokeWidth={1.6} />
                    </div>
                    <span className="font-mono text-[13px] text-[var(--ink-subtle)] tabular-nums">
                      {feature.index}
                    </span>
                  </div>

                  <h3 className="type-h3 font-semibold text-[var(--ink-primary)]">
                    {feature.title}
                  </h3>
                  <p className="mt-1.5 text-[15.5px] font-medium text-[var(--accent-cyan)]">
                    {feature.subtitle}
                  </p>
                  <p className="mt-4 type-body text-[var(--ink-secondary)]">
                    {feature.description}
                  </p>
                </div>

                <div className="mt-7 pt-5 border-t border-[var(--border-divider)] font-mono text-[12px] text-[var(--ink-muted)]">
                  {feature.specLabel}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
