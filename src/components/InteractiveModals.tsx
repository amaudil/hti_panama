import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  X,
  ArrowLeft,
  ArrowRight,
  Search,
  CheckCircle2,
  ShieldCheck,
  Building2,
  Layers,
  AlertCircle,
} from 'lucide-react';
import {
  PARTNER_BRANDS,
  USE_CASES,
  INDUSTRIES,
  type PartnerBrand,
  type BrandId,
} from '../data/forensicData';
import { PartnerLogoSlot } from './BrandMark';
import { BrandPortfolioGrid } from './BrandPortfolioGrid';

/* =========================================================================
   Brand Product Detail Modal
   ========================================================================= */
interface ProductDetailModalProps {
  brand: PartnerBrand | null;
  onClose: () => void;
  onRequestQuote: (topic: string) => void;
  onSelectBrand?: (brand: PartnerBrand) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  brand,
  onClose,
  onRequestQuote,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (brand && scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [brand?.id]);

  useEffect(() => {
    if (!brand) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [brand, onClose]);

  if (!brand) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[var(--bg-modal-backdrop)] backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="brand-modal-title"
      onClick={onClose}
    >
      <div
        ref={scrollContainerRef}
        className="w-full max-w-[1440px] max-h-[90vh] overflow-y-auto rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-modal)] animate-panel-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-[var(--bg-surface)]/95 backdrop-blur-md border-b border-[var(--border-divider)]">
          {/* Encabezado exclusivo de la marca con acción clara para volver al catálogo */}
          <div className="flex items-start justify-between gap-4 px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-5 min-w-0">
              <PartnerLogoSlot
                brandId={brand.id}
                brandName={brand.name}
                logoSrc={brand.logoSrc}
                size="modal"
                className="shrink-0"
              />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs sm:text-[13px] text-[var(--ink-secondary)]">
                  <span className="text-[var(--accent-emerald)] font-semibold">{brand.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{brand.divisionCode}</span>
                </div>
                <h2
                  id="brand-modal-title"
                  className="mt-0.5 text-[clamp(1.55rem,2.4vw,2.2rem)] font-semibold tracking-[-0.02em] leading-[1.15] text-[var(--ink-primary)] truncate"
                >
                  {brand.name}
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-inset)] text-xs sm:text-sm font-medium text-[var(--ink-primary)] hover:border-[var(--accent-emerald)] hover:bg-[var(--bg-dock-active)] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-emerald)]"
              >
                <ArrowLeft className="w-4 h-4 text-[var(--accent-emerald)] shrink-0" strokeWidth={2.1} />
                <span className="hidden sm:inline">Volver al catálogo</span>
                <span className="sm:hidden">Volver</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar detalle de marca"
                className="w-9 h-9 rounded-lg border border-[var(--border-strong)] flex items-center justify-center text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:border-[var(--accent-emerald)] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="px-4 sm:px-6 lg:px-8 py-6 sm:py-7 space-y-6">
          <p className="type-lead text-[var(--ink-secondary)] max-w-[82ch]">
            {brand.fullDescription}
          </p>

          <BrandPortfolioGrid
            brand={brand}
            onRequestProductInfo={(selectedBrand, product, subEquipment) => {
              onClose();
              const topic = subEquipment
                ? `Información técnica: ${selectedBrand.name} — ${subEquipment.name} (${subEquipment.code})`
                : `Información técnica: ${selectedBrand.name} — ${product.name}`;
              onRequestQuote(topic);
            }}
          />

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-5 border-t border-[var(--border-divider)]">
            <span className="text-sm sm:text-[15px] text-[var(--ink-secondary)]">
              Distribución oficial, licenciamiento y soporte local en Panamá.
            </span>
            <button
              type="button"
              onClick={() => {
                onClose();
                onRequestQuote(`Evaluación técnica: ${brand.name}`);
              }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 sm:px-7 sm:py-3.5 rounded-xl bg-[var(--accent-cta-bg)] text-[var(--accent-cta-ink)] text-sm sm:text-base font-semibold hover:bg-[var(--accent-cta-hover)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Solicitar demo de {brand.name}</span>
              <ArrowRight className="w-4.5 h-4.5 shrink-0" strokeWidth={2.2} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* =========================================================================
   Contact / Evaluation Request Modal with Validation
   ========================================================================= */
interface ContactModalProps {
  isOpen: boolean;
  initialTopic: string;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({
  isOpen,
  initialTopic,
  onClose,
}) => {
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState(initialTopic || 'Evaluación institucional');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [receiptCode, setReceiptCode] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setInterest(initialTopic || 'Evaluación institucional');
      setError(null);
      setReceiptCode(null);
    }
  }, [isOpen, initialTopic]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedOrg = organization.trim();
    const trimmedEmail = email.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

    if (trimmedName.length < 3) {
      setError('Ingrese su nombre completo para asignar un especialista.');
      return;
    }
    if (trimmedOrg.length < 2) {
      setError('Indique el nombre de su institución o empresa.');
      return;
    }
    if (!emailValid) {
      setError('Ingrese un correo electrónico corporativo válido.');
      return;
    }

    setError(null);
    const refNumber = `HTI-${new Date().getFullYear()}-${String(
      Math.floor(1000 + Math.random() * 9000)
    )}`;
    setReceiptCode(refNumber);
  };

  const resetAndClose = () => {
    setName('');
    setOrganization('');
    setEmail('');
    setPhone('');
    setMessage('');
    setError(null);
    setReceiptCode(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[var(--bg-modal-backdrop)] backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={resetAndClose}
    >
      <div
        className="w-full max-w-[580px] max-h-[90vh] overflow-y-auto rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-modal)] animate-panel-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-6 sm:px-7 py-5 border-b border-[var(--border-divider)]">
          <div>
            <div className="font-mono text-[11px] text-[var(--accent-emerald)]">
              Canal Confidencial
            </div>
            <h2
              id="contact-modal-title"
              className="mt-1 text-[21px] font-semibold tracking-[-0.02em] text-[var(--ink-primary)]"
            >
              Solicitar evaluación técnica
            </h2>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Cerrar formulario"
            className="w-9 h-9 rounded-lg border border-[var(--border-subtle)] flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink-primary)] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-7">
          {receiptCode ? (
            <div className="py-6 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-[var(--bg-dock-active)] border border-[var(--border-emerald-soft)] flex items-center justify-center mx-auto text-[var(--accent-emerald)]">
                <CheckCircle2 className="w-6 h-6" strokeWidth={1.8} />
              </div>
              <div>
                <h3 className="text-[20px] font-semibold text-[var(--ink-primary)]">
                  Solicitud registrada
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.6] text-[var(--ink-secondary)] max-w-[40ch] mx-auto">
                  Un ingeniero especialista de HTI Panamá se pondrá en contacto con <span className="text-[var(--ink-primary)] font-medium">{email}</span> en un plazo hábil.
                </p>
              </div>
              <div className="inline-block px-4 py-2 rounded-lg bg-[var(--bg-inset)] border border-[var(--border-subtle)] font-mono text-[12px] text-[var(--accent-emerald)] tabular-nums">
                Referencia: {receiptCode}
              </div>
              <div className="pt-4">
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="px-6 py-3 sm:px-7 sm:py-3.5 rounded-xl bg-[var(--accent-cta-bg)] text-[var(--accent-cta-ink)] text-sm sm:text-base font-semibold hover:bg-[var(--accent-cta-hover)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Volver al sitio
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 p-3.5 rounded-lg bg-red-500/10 border border-red-500/30 text-[13px] text-red-700 dark:text-red-200"
                >
                  <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="hti-name" className="block text-[13px] font-medium text-[var(--ink-primary)] mb-1.5">
                    Nombre completo *
                  </label>
                  <input
                    id="hti-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ej. Roberto Mendoza"
                    className="w-full h-11 px-3.5 rounded-lg bg-[var(--bg-inset)] border border-[var(--border-subtle)] text-[14px] text-[var(--ink-primary)] placeholder-[var(--ink-subtle)] focus:outline-none focus:border-[var(--accent-emerald)] transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="hti-org" className="block text-[13px] font-medium text-[var(--ink-primary)] mb-1.5">
                    Institución / Empresa *
                  </label>
                  <input
                    id="hti-org"
                    type="text"
                    required
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Ej. Banco Regional / Fiscalía"
                    className="w-full h-11 px-3.5 rounded-lg bg-[var(--bg-inset)] border border-[var(--border-subtle)] text-[14px] text-[var(--ink-primary)] placeholder-[var(--ink-subtle)] focus:outline-none focus:border-[var(--accent-emerald)] transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="hti-email" className="block text-[13px] font-medium text-[var(--ink-primary)] mb-1.5">
                    Correo corporativo *
                  </label>
                  <input
                    id="hti-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nombre@institucion.pa"
                    className="w-full h-11 px-3.5 rounded-lg bg-[var(--bg-inset)] border border-[var(--border-subtle)] text-[14px] text-[var(--ink-primary)] placeholder-[var(--ink-subtle)] focus:outline-none focus:border-[var(--accent-emerald)] transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="hti-phone" className="block text-[13px] font-medium text-[var(--ink-primary)] mb-1.5">
                    Teléfono / WhatsApp
                  </label>
                  <input
                    id="hti-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+507 6000-0000"
                    className="w-full h-11 px-3.5 rounded-lg bg-[var(--bg-inset)] border border-[var(--border-subtle)] text-[14px] text-[var(--ink-primary)] placeholder-[var(--ink-subtle)] focus:outline-none focus:border-[var(--accent-emerald)] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="hti-interest" className="block text-[13px] font-medium text-[var(--ink-primary)] mb-1.5">
                  Área o solución de interés
                </label>
                <select
                  id="hti-interest"
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-lg bg-[var(--bg-inset)] border border-[var(--border-subtle)] text-[14px] text-[var(--ink-primary)] focus:outline-none focus:border-[var(--accent-emerald)] transition-colors"
                >
                  <option value={interest}>{interest}</option>
                  <option value="Cellebrite — Forense Móvil">Cellebrite — Forense Móvil</option>
                  <option value="Regula — Verificación Documental">Regula — Verificación Documental</option>
                  <option value="Digital Intelligence — OSINT">Digital Intelligence — OSINT</option>
                  <option value="Neurotechnology — Biometría">Neurotechnology — Biometría</option>
                  <option value="FARO — Escaneo Láser 3D">FARO — Escaneo Láser 3D</option>
                  <option value="Searchlight Cyber — Dark Web">Searchlight Cyber — Dark Web</option>
                  <option value="Diseño de Laboratorio Forense">Diseño de Laboratorio Forense</option>
                </select>
              </div>

              <div>
                <label htmlFor="hti-message" className="block text-[13px] font-medium text-[var(--ink-primary)] mb-1.5">
                  Alcance o requerimiento (opcional)
                </label>
                <textarea
                  id="hti-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describa brevemente el objetivo operativo o el plazo estimado."
                  className="w-full p-3.5 rounded-lg bg-[var(--bg-inset)] border border-[var(--border-subtle)] text-[14px] text-[var(--ink-primary)] placeholder-[var(--ink-subtle)] focus:outline-none focus:border-[var(--accent-emerald)] transition-colors resize-none"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="text-[12.5px] text-[var(--ink-muted)]">
                  Tratamiento confidencial bajo política ISO 9001:2015.
                </span>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 sm:px-7 sm:py-3.5 rounded-xl bg-[var(--accent-cta-bg)] text-[var(--accent-cta-ink)] text-sm sm:text-base font-semibold hover:bg-[var(--accent-cta-hover)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Enviar solicitud</span>
                  <ArrowRight className="w-4.5 h-4.5 shrink-0" strokeWidth={2.2} />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

/* =========================================================================
   Global Quick Search Modal
   ========================================================================= */
interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectBrand: (brandId: BrandId) => void;
  onNavigateSection: (section: 'casos' | 'industrias' | 'productos') => void;
}

interface SearchResult {
  id: string;
  kind: 'Marca' | 'Producto' | 'Caso de uso' | 'Industria';
  title: string;
  subtitle: string;
  action: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectBrand,
  onNavigateSection,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const results = useMemo<SearchResult[]>(() => {
    const q = query.trim().toLowerCase();
    const all: SearchResult[] = [];

    for (const brand of PARTNER_BRANDS) {
      all.push({
        id: `b-${brand.id}`,
        kind: 'Marca',
        title: brand.name,
        subtitle: `${brand.categoryLabel} · ${brand.shortDescription}`,
        action: () => {
          onClose();
          onSelectBrand(brand.id);
        },
      });
      for (const product of brand.products) {
        all.push({
          id: `p-${product.code}`,
          kind: 'Producto',
          title: `${product.name}`,
          subtitle: `${brand.name} · ${product.type} · ${product.summary}`,
          action: () => {
            onClose();
            onSelectBrand(brand.id);
          },
        });
      }
    }

    for (const uc of USE_CASES) {
      all.push({
        id: uc.id,
        kind: 'Caso de uso',
        title: uc.title,
        subtitle: `${uc.categoryLabel} · ${uc.relatedBrandName}`,
        action: () => {
          onClose();
          onNavigateSection('casos');
        },
      });
    }

    for (const ind of INDUSTRIES) {
      all.push({
        id: ind.id,
        kind: 'Industria',
        title: ind.title,
        subtitle: `${ind.categoryLabel} · ${ind.compliance}`,
        action: () => {
          onClose();
          onNavigateSection('industrias');
        },
      });
    }

    if (!q) {
      return all.filter((item) => item.kind === 'Marca').slice(0, 6);
    }

    return all
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.kind.toLowerCase().includes(q)
      )
      .slice(0, 10);
  }, [query, onClose, onSelectBrand, onNavigateSection]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] p-4 bg-[var(--bg-modal-backdrop)] backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Buscador global HTI Panamá"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[620px] rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-modal)] overflow-hidden animate-panel-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-5 h-14 border-b border-[var(--border-divider)]">
          <Search className="w-4 h-4 text-[var(--accent-emerald)] shrink-0" strokeWidth={1.9} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar Cellebrite, Regula, KYC, ransomware, FARO..."
            className="flex-1 bg-transparent text-[15px] text-[var(--ink-primary)] placeholder-[var(--ink-subtle)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar búsqueda"
            className="font-mono text-[11px] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] px-2 py-1 rounded border border-[var(--border-subtle)] cursor-pointer"
          >
            Esc
          </button>
        </div>

        <div className="max-h-[380px] overflow-y-auto divide-y divide-[var(--border-divider)]">
          {results.length === 0 ? (
            <div className="py-12 px-6 text-center">
              <p className="text-[14.5px] text-[var(--ink-muted)]">
                No se encontraron resultados para “{query}”.
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="mt-3 text-[13.5px] text-[var(--accent-emerald)] hover:underline cursor-pointer"
              >
                Restablecer búsqueda
              </button>
            </div>
          ) : (
            results.map((item) => {
              const Icon =
                item.kind === 'Marca' || item.kind === 'Producto'
                  ? Layers
                  : item.kind === 'Caso de uso'
                  ? ShieldCheck
                  : Building2;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={item.action}
                  className="w-full px-5 py-3.5 text-left flex items-center gap-3.5 hover:bg-black/[0.03] dark:hover:bg-white/[0.04] transition-colors cursor-pointer"
                >
                  <div className="w-8 h-8 rounded-lg bg-[var(--bg-inset)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--ink-muted)] shrink-0">
                    <Icon className="w-4 h-4" strokeWidth={1.6} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[14.5px] font-medium text-[var(--ink-primary)] truncate">
                        {item.title}
                      </span>
                      <span className="font-mono text-[10.5px] text-[var(--accent-emerald)] shrink-0">
                        {item.kind}
                      </span>
                    </div>
                    <p className="text-[12.5px] text-[var(--ink-muted)] truncate mt-0.5">
                      {item.subtitle}
                    </p>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-[var(--ink-subtle)] shrink-0" />
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

/* =========================================================================
   Legal / ISO 9001 Reader Modal
   ========================================================================= */
interface LegalModalProps {
  activeTab: 'aviso' | 'privacidad' | 'calidad' | null;
  onChangeTab: (tab: 'aviso' | 'privacidad' | 'calidad') => void;
  onClose: () => void;
}

const LEGAL_COPY: Record<'aviso' | 'privacidad' | 'calidad', { title: string; paragraphs: string[] }> = {
  aviso: {
    title: 'Aviso Legal',
    paragraphs: [
      'HTI Panamá suministra tecnologías de ciencia forense digital, verificación documental, biometría e inteligencia de amenazas exclusivamente a entidades gubernamentales, organismos judiciales, instituciones financieras reguladas y corporaciones debidamente acreditadas.',
      'Todas las marcas mencionadas (Cellebrite, Regula, Digital Intelligence, Neurotechnology, FARO y Searchlight Cyber) pertenecen a sus respectivos propietarios. HTI Panamá actúa como integrador, distribuidor autorizado y proveedor de soporte técnico en la región.',
    ],
  },
  privacidad: {
    title: 'Política de Privacidad y Confidencialidad',
    paragraphs: [
      'Los datos remitidos mediante nuestros canales de evaluación técnica o soporte se tratan bajo estricta confidencialidad institucional y se utilizan únicamente para atender solicitudes de demostración, cotización o asistencia especializada.',
      'HTI Panamá no comercializa ni transfiere información de contacto a terceros ajenos a la atención directa del requerimiento, y aplica controles de seguridad acordes con las mejores prácticas de protección de datos.',
    ],
  },
  calidad: {
    title: 'Política de Calidad ISO 9001:2015',
    paragraphs: [
      'Nuestro sistema de gestión de calidad ISO 9001:2015 garantiza trazabilidad en cada etapa: levantamiento técnico, suministro de licencias y hardware oficial, capacitación de personal y soporte postventa en sitio o remoto.',
      'Operamos bajo indicadores de cumplimiento verificables orientados a preservar la continuidad operativa y la validez técnica de los laboratorios y equipos atendidos en Panamá y Latinoamérica.',
    ],
  },
};

export const LegalModal: React.FC<LegalModalProps> = ({ activeTab, onChangeTab, onClose }) => {
  useEffect(() => {
    if (!activeTab) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeTab, onClose]);

  if (!activeTab) return null;
  const copy = LEGAL_COPY[activeTab];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[var(--bg-modal-backdrop)] backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[580px] rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-6 sm:p-7 shadow-[var(--shadow-modal)] animate-panel-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[var(--border-divider)]">
          <h2 id="legal-modal-title" className="text-[19px] font-semibold text-[var(--ink-primary)]">
            {copy.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar documento legal"
            className="w-8 h-8 rounded-lg border border-[var(--border-subtle)] flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink-primary)] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {(
            [
              ['aviso', 'Aviso legal'],
              ['privacidad', 'Privacidad'],
              ['calidad', 'ISO 9001'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => onChangeTab(id)}
              className={`px-3 py-1.5 rounded-lg text-[12.5px] font-medium transition-colors cursor-pointer ${
                activeTab === id
                  ? 'bg-[var(--bg-dock-active)] text-[var(--accent-emerald)] border border-[var(--border-emerald-soft)]'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)] border border-[var(--border-subtle)]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="mt-5 space-y-4 text-[14.5px] leading-[1.68] text-[var(--ink-secondary)]">
          {copy.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </div>
  );
};
