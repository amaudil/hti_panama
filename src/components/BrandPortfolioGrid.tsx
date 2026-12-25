import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import type {
  BrandProduct,
  BrandSubEquipment,
  PartnerBrand,
} from '../data/forensicData';
import { ProductVisualSlot } from './ProductVisualSlot';

interface BrandPortfolioGridProps {
  brand: PartnerBrand;
  onRequestProductInfo: (
    brand: PartnerBrand,
    product: BrandProduct,
    subEquipment?: BrandSubEquipment
  ) => void;
  /** Permite cambiar la etiqueta del botón CTA si se reutiliza en otra vista */
  ctaLabel?: string;
}

/**
 * Grilla simplificada y reusable del portafolio de soluciones de cada marca.
 * - Orientada a clientes no técnicos: imagen protagonista limpia, código de referencia,
 *   título, resumen breve (2–3 líneas) y CTA "Pedir información" alineado al fondo.
 * - Muestra chips interactivos únicamente cuando el producto incluye sub-equipos (ej. RG-MOI).
 */
export const BrandPortfolioGrid: React.FC<BrandPortfolioGridProps> = ({
  brand,
  onRequestProductInfo,
  ctaLabel = 'Pedir información',
}) => {
  const [activeScope, setActiveScope] = useState<string>('todos');
  const [selectedSubByCode, setSelectedSubByCode] = useState<
    Record<string, string | null>
  >({});

  useEffect(() => {
    setActiveScope('todos');
    setSelectedSubByCode({});
  }, [brand.id]);

  const toggleSubEquipment = (code: string, subId: string) => {
    setSelectedSubByCode((prev) => ({
      ...prev,
      [code]: prev[code] === subId ? null : subId,
    }));
  };

  const clearSubEquipment = (code: string) => {
    setSelectedSubByCode((prev) => ({ ...prev, [code]: null }));
  };

  const scopeOptions = useMemo(() => {
    const counts = new Map<string, number>();
    for (const product of brand.products) {
      if (product.scope) {
        counts.set(product.scope, (counts.get(product.scope) || 0) + 1);
      }
    }
    return Array.from(counts.entries()).map(([label, count]) => ({
      id: label,
      label,
      count,
    }));
  }, [brand.products]);

  const showFilters = scopeOptions.length > 1;

  const visibleProducts = useMemo(() => {
    if (activeScope === 'todos') return brand.products;
    return brand.products.filter((product) => product.scope === activeScope);
  }, [brand.products, activeScope]);

  return (
    <div className="space-y-6">
      {/* Filtros simples por categoría */}
      {showFilters && (
        <div
          role="tablist"
          aria-label={`Filtrar soluciones de ${brand.name}`}
          className="flex flex-wrap items-center gap-2 p-1.5 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-strong)] w-fit max-w-full"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeScope === 'todos'}
            onClick={() => setActiveScope('todos')}
            className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-emerald)] ${
              activeScope === 'todos'
                ? 'bg-[var(--accent-cta-bg)] text-[var(--accent-cta-ink)] font-semibold'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            Todos ({brand.products.length})
          </button>
          {scopeOptions.map((option) => {
            const isSelected = activeScope === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveScope(option.id)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-emerald)] ${
                  isSelected
                    ? 'bg-[var(--accent-cta-bg)] text-[var(--accent-cta-ink)] font-semibold'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {option.label} ({option.count})
              </button>
            );
          })}
        </div>
      )}

      {/* Grilla adaptable unificada: 1 columna móvil, 2 tablet, 3 escritorio */}
      <div
        key={`${brand.id}-${activeScope}`}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch animate-tab-fade"
      >
        {visibleProducts.map((product) => {
          const subItems = product.subEquipment ?? [];
          const selectedSubId = selectedSubByCode[product.code] ?? null;
          const selectedSub =
            subItems.find((item) => item.id === selectedSubId) ?? null;

          return (
            <article
              key={product.code}
              className="group flex flex-col h-full rounded-2xl bg-[var(--bg-inset)] border border-[var(--border-subtle)] hover:border-[var(--border-emerald-soft)] hover:-translate-y-1 hover:shadow-[var(--shadow-card)] transition-all duration-300 p-4 sm:p-5"
            >
              <div className="flex flex-col flex-1">
                {/* Imagen o mosaico protagonista limpio */}
                <ProductVisualSlot
                  brandId={brand.id}
                  product={product}
                  aspectVariant={brand.id === 'cellebrite' ? '16/9' : '4/3'}
                  selectedSubEquipmentId={selectedSubId}
                  onSelectSubEquipment={(subId) =>
                    setSelectedSubByCode((prev) => ({
                      ...prev,
                      [product.code]: subId,
                    }))
                  }
                  onClearSubEquipment={() => clearSubEquipment(product.code)}
                />

                {/* Sub-equipos clicables únicamente cuando el módulo los define (ej. RG-MOI) */}
                {subItems.length > 0 && (
                  <div className="mb-4 space-y-3">
                    <div
                      role="group"
                      aria-label={`Equipos incluidos en ${product.name}`}
                      className="flex flex-wrap gap-2"
                    >
                      {subItems.map((sub) => {
                        const isActive = selectedSubId === sub.id;
                        return (
                          <button
                            key={sub.id}
                            type="button"
                            onClick={() => toggleSubEquipment(product.code, sub.id)}
                            aria-pressed={isActive}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs sm:text-sm font-medium leading-none transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-emerald)] ${
                              isActive
                                ? 'bg-[var(--accent-cta-bg)] border-[var(--accent-cta-bg)] text-[var(--accent-cta-ink)] font-semibold shadow-sm'
                                : 'bg-[var(--bg-surface)] border-[var(--border-strong)] text-[var(--ink-primary)] hover:border-[var(--accent-emerald)] hover:bg-[var(--bg-dock-active)]'
                            }`}
                          >
                            <span
                              className={`font-mono tabular-nums text-xs font-semibold ${
                                isActive
                                  ? 'text-[var(--accent-cta-ink)]/85'
                                  : 'text-[var(--accent-emerald)]'
                              }`}
                            >
                              {sub.index}
                            </span>
                            <span>{sub.shortLabel}</span>
                          </button>
                        );
                      })}
                    </div>

                    {selectedSub && (
                      <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-emerald-soft)] p-4 animate-tab-fade shadow-[var(--shadow-card)]">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <div className="font-mono text-xs sm:text-sm font-semibold tracking-[0.04em] text-[var(--accent-emerald)] tabular-nums">
                              {selectedSub.code}
                            </div>
                            <h4 className="mt-1 text-base sm:text-lg font-semibold leading-snug text-[var(--ink-primary)]">
                              {selectedSub.name}
                            </h4>
                          </div>
                          <button
                            type="button"
                            onClick={() => clearSubEquipment(product.code)}
                            aria-label={`Cerrar ficha de ${selectedSub.name}`}
                            className="w-7 h-7 rounded-lg border border-[var(--border-strong)] flex items-center justify-center text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:border-[var(--accent-emerald)] hover:bg-[var(--bg-inset)] transition-colors cursor-pointer shrink-0"
                          >
                            <X className="w-4 h-4" strokeWidth={2.1} />
                          </button>
                        </div>
                        <p className="mt-2 text-sm sm:text-base leading-relaxed text-[var(--ink-secondary)]">
                          {selectedSub.summary}
                        </p>
                        <button
                          type="button"
                          onClick={() =>
                            onRequestProductInfo(brand, product, selectedSub)
                          }
                          className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-emerald)] hover:opacity-80 transition-opacity cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-emerald)] rounded"
                        >
                          <span>Pedir información de {selectedSub.code}</span>
                          <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={2.2} />
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {/* Solo lo esencial: código de referencia, título y resumen breve en 2–3 líneas */}
                <div className="font-mono text-xs sm:text-sm font-semibold tracking-[0.04em] text-[var(--accent-emerald)] tabular-nums mb-1.5">
                  {product.code}
                </div>

                <h3 className="type-h3 font-semibold text-[var(--ink-primary)]">
                  {product.name}
                </h3>

                <p className="mt-2.5 type-body text-[var(--ink-secondary)] line-clamp-3">
                  {product.summary}
                </p>
              </div>

              {/* CTA principal alineado al fondo */}
              <div className="mt-auto pt-6">
                <button
                  type="button"
                  onClick={() => onRequestProductInfo(brand, product)}
                  className="w-full px-5 py-3.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-strong)] hover:border-[var(--border-emerald-soft)] hover:bg-[var(--bg-dock-active)] text-sm sm:text-base font-semibold text-[var(--ink-primary)] transition-all duration-200 flex items-center justify-between gap-2 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-emerald)]"
                >
                  <span>{ctaLabel}</span>
                  <ArrowRight
                    className="w-4.5 h-4.5 text-[var(--accent-emerald)] transition-transform duration-200 group-hover:translate-x-0.5 shrink-0"
                    strokeWidth={2.1}
                  />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
