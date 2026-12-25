import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  PARTNER_BRANDS,
  type BrandFilterCategory,
  type PartnerBrand,
} from '../data/forensicData';
import { PartnerLogoSlot } from './BrandMark';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface ProductEcosystemProps {
  onSelectBrand: (brand: PartnerBrand) => void;
}

const FILTER_OPTIONS: { id: BrandFilterCategory; label: string }[] = [
  { id: 'todas', label: 'Todas las marcas' },
  { id: 'movil-lab', label: 'Forense Móvil' },
  { id: 'identidad-biometria', label: 'Identidad y Biometría' },
  { id: 'inteligencia', label: 'OSINT y Dark Web' },
  { id: 'escaneo-3d', label: 'Escaneo 3D' },
];

export const ProductEcosystem: React.FC<ProductEcosystemProps> = ({ onSelectBrand }) => {
  const [filter, setFilter] = useState<BrandFilterCategory>('todas');
  const headerReveal = useScrollReveal<HTMLDivElement>();
  const gridReveal = useScrollReveal<HTMLDivElement>(0.08);

  const filteredBrands =
    filter === 'todas'
      ? PARTNER_BRANDS
      : PARTNER_BRANDS.filter((brand) => brand.filterGroup === filter);

  return (
    <section
      id="productos"
      className="relative w-full py-24 sm:py-32 border-t border-[var(--border-divider)] bg-[var(--bg-canvas)] scroll-mt-20 transition-colors duration-300"
    >
      <div className="page-container">
        <div
          ref={headerReveal.ref}
          className={`flex flex-col xl:flex-row xl:items-end justify-between gap-8 xl:gap-12 mb-14 sm:mb-16 reveal-base ${
            headerReveal.isVisible ? 'reveal-visible' : ''
          }`}
        >
          <div className="max-w-[780px] min-w-0">
            <div className="type-eyebrow text-[var(--eyebrow-emerald)] mb-4">
              Ecosistema de Productos
            </div>
            <h2 className="type-h2 font-semibold text-[var(--ink-primary)]">
              Tecnología oficial de fabricantes líderes
            </h2>
            <p className="mt-5 type-lead font-medium text-[var(--ink-secondary)] max-w-[46ch] text-pretty">
              Integramos plataformas de referencia internacional con respaldo local, renovación de licencias y capacitación certificada.
            </p>
          </div>

          {/* Interactive category filter controls */}
          <div
            role="tablist"
            aria-label="Filtrar ecosistema por categoría"
            className="flex flex-wrap gap-1.5 p-1.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] self-start xl:self-end shrink-0"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = filter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(option.id)}
                  className={`px-4 py-2.5 rounded-lg text-[13.5px] font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-emerald)] ${
                    active
                      ? 'bg-[var(--accent-cta-bg)] text-[var(--accent-cta-ink)] font-semibold'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Full-width ecosystem grid */}
        <div
          ref={gridReveal.ref}
          key={filter}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 xl:gap-7 items-stretch animate-tab-fade"
        >
          {filteredBrands.map((brand, index) => (
            <article
              key={brand.id}
              role="button"
              tabIndex={0}
              onClick={() => onSelectBrand(brand)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectBrand(brand);
                }
              }}
              aria-label={`Ver soluciones de ${brand.name}`}
              style={{ transitionDelay: `${index * 60}ms` }}
              className={`group relative overflow-hidden flex flex-col h-full rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--border-emerald-soft)] hover:-translate-y-1.5 transition-all duration-300 shadow-[var(--shadow-card)] p-5 sm:p-6 xl:p-7 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-emerald)] reveal-base ${
                gridReveal.isVisible ? 'reveal-visible' : ''
              }`}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[var(--accent-emerald)] to-transparent opacity-0 scale-x-50 group-hover:opacity-100 group-hover:scale-x-100 transition-all duration-300"
              />

              <div className="flex flex-col flex-1">
                <PartnerLogoSlot
                  brandId={brand.id}
                  brandName={brand.name}
                  logoSrc={brand.logoSrc}
                  size="card"
                  className="mb-5 group-hover:border-[var(--border-emerald-soft)]"
                />

                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 mb-3.5 font-mono text-xs sm:text-[13px] leading-tight">
                  <span className="text-[var(--accent-emerald)] font-semibold">
                    {brand.categoryLabel}
                  </span>
                  <span className="text-[var(--ink-secondary)] tabular-nums">
                    {brand.divisionCode}
                  </span>
                </div>

                <h3 className="type-h3 font-semibold text-[var(--ink-primary)]">
                  {brand.name}
                </h3>

                <p className="mt-3 type-body text-[var(--ink-secondary)]">
                  {brand.shortDescription}
                </p>

                <div className="mt-6 pt-5 border-t border-[var(--border-divider)] flex flex-wrap gap-x-2.5 gap-y-1.5 font-mono text-xs sm:text-[13px] text-[var(--ink-secondary)]">
                  {brand.standards.map((std, idx) => (
                    <React.Fragment key={std}>
                      {idx > 0 && <span aria-hidden="true" className="opacity-45">·</span>}
                      <span>{std}</span>
                    </React.Fragment>
                  ))}
                </div>
              </div>

              <div className="mt-auto pt-7">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectBrand(brand);
                  }}
                  className="w-full px-6 py-3 sm:px-7 sm:py-3.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-inset)] text-sm sm:text-base font-semibold text-[var(--ink-primary)] group-hover:border-[var(--border-emerald-soft)] group-hover:bg-[var(--bg-dock-active)] transition-all duration-200 flex items-center justify-between whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-emerald)]"
                >
                  <span>Ver productos</span>
                  <ArrowRight
                    className="w-4.5 h-4.5 text-[var(--accent-emerald)] transition-transform duration-200 group-hover:translate-x-1 shrink-0"
                    strokeWidth={2.1}
                  />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
