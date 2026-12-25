import React, { useId, useState } from 'react';
import { ChevronLeft, ChevronRight, Grid2x2 } from 'lucide-react';
import type { BrandId, BrandProduct } from '../data/forensicData';

interface ProductVisualSlotProps {
  brandId: BrandId;
  product: BrandProduct;
  selectedSubEquipmentId?: string | null;
  onSelectSubEquipment?: (subId: string) => void;
  onClearSubEquipment?: () => void;
  aspectVariant?: '16/9' | '4/3';
}

const MOSAIC_COL_CLASS: Record<0 | 1, string> = {
  0: 'left-0',
  1: '-left-full',
};

const MOSAIC_ROW_CLASS: Record<0 | 1 | 2, string> = {
  0: 'top-0',
  1: '-top-full',
  2: '-top-[200%]',
};

/**
 * Encabezado visual limpio y reutilizable (16:9 o 4:3) para cada tarjeta del portafolio.
 * - Muestra directamente la fotografía principal o un slider de fotos individuales en alta resolución.
 * - Si un archivo aún no está disponible o falla al cargar, muestra automáticamente
 *   el esquema técnico SVG de forma silenciosa y limpia.
 */
export const ProductVisualSlot: React.FC<ProductVisualSlotProps> = ({
  brandId,
  product,
  selectedSubEquipmentId = null,
  onSelectSubEquipment,
  onClearSubEquipment,
  aspectVariant = '4/3',
}) => {
  const [failedUrls, setFailedUrls] = useState<Record<string, boolean>>({});

  const primaryMediaUrl =
    product.mediaSrc || product.imageUrl || product.imageSrc || undefined;
  const resolvedFit = product.mediaFit || 'cover';
  const resolvedTone = product.mediaTone || 'auto';

  const mosaicItems =
    product.subEquipment?.filter((item) => Boolean(item.mosaicCell)) ?? [];
  const hasMosaicOverlay = mosaicItems.length === 6;

  const allSubItems = !hasMosaicOverlay ? product.subEquipment ?? [] : [];
  const hasDirectSlider = allSubItems.some((item) => Boolean(item.mediaSrc));
  const sliderItems = hasDirectSlider ? allSubItems : [];

  const navItems = hasMosaicOverlay ? mosaicItems : sliderItems;
  const selectedNavIdx = navItems.findIndex(
    (item) => item.id === selectedSubEquipmentId
  );
  const activeNavIdx = hasDirectSlider
    ? selectedNavIdx >= 0
      ? selectedNavIdx
      : 0
    : selectedNavIdx;
  const activeNavItem = activeNavIdx >= 0 ? navItems[activeNavIdx] : null;
  const activeMosaicItem = hasMosaicOverlay ? activeNavItem : null;

  const resolvedMediaUrl = hasDirectSlider
    ? activeNavItem?.mediaSrc || undefined
    : primaryMediaUrl;

  const resolvedAlt =
    activeNavItem?.imageAlt ||
    activeNavItem?.name ||
    product.imageAlt ||
    `Vista de ${product.name}`;

  const canDisplayImage = Boolean(
    resolvedMediaUrl && !failedUrls[resolvedMediaUrl]
  );
  const useLightStudioBackdrop = canDisplayImage && resolvedTone === 'light';
  const useCharcoalStudioBackdrop =
    canDisplayImage && resolvedTone === 'charcoal';
  const useDarkTechBackdrop = canDisplayImage && resolvedTone === 'dark';

  const handleImageError = () => {
    if (!resolvedMediaUrl) return;
    if (import.meta.env.DEV && !failedUrls[resolvedMediaUrl]) {
      console.info(
        `[HTI Media] Archivo aún no disponible en "${resolvedMediaUrl}". Mostrando respaldo SVG técnico para ${product.code}.`
      );
    }
    setFailedUrls((prev) => ({ ...prev, [resolvedMediaUrl]: true }));
  };

  const stepSlider = (direction: -1 | 1) => {
    if (navItems.length === 0 || !onSelectSubEquipment) return;
    if (activeNavIdx === -1) {
      onSelectSubEquipment(
        direction === 1 ? navItems[0].id : navItems[navItems.length - 1].id
      );
      return;
    }
    const nextIdx =
      (activeNavIdx + direction + navItems.length) % navItems.length;
    onSelectSubEquipment(navItems[nextIdx].id);
  };

  const aspectClass =
    aspectVariant === '16/9' ? 'aspect-video' : 'aspect-[4/3]';

  return (
    <div
      className={`relative ${aspectClass} w-full rounded-xl overflow-hidden mb-5 border border-[var(--border-subtle)] group-hover:border-[var(--border-emerald-soft)] transition-colors duration-300 ${
        useLightStudioBackdrop
          ? 'bg-white ring-1 ring-inset ring-black/[0.04]'
          : useCharcoalStudioBackdrop
          ? 'bg-[#454545] ring-1 ring-inset ring-white/[0.06]'
          : useDarkTechBackdrop
          ? 'bg-[#0b1116] ring-1 ring-inset ring-white/[0.08]'
          : 'bg-[#e9eeeb] dark:bg-[#161918]'
      }`}
    >
      {/* Subtle architectural grid (shown behind clean SVG schematic fallback) */}
      {!canDisplayImage && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.42] dark:opacity-[0.32]"
          style={{
            backgroundImage:
              'linear-gradient(to right, var(--border-divider) 1px, transparent 1px), linear-gradient(to bottom, var(--border-divider) 1px, transparent 1px)',
            backgroundSize: '26px 26px',
          }}
        />
      )}

      {/* Ambient corner glow for schematic views */}
      {!canDisplayImage && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 -right-10 w-36 h-36 rounded-full opacity-20 dark:opacity-25 blur-2xl"
          style={{
            background:
              'radial-gradient(circle, var(--accent-emerald) 0%, transparent 72%)',
          }}
        />
      )}

      {/* Clean hero image / direct slider / optional 2x3 mosaic / silent SVG fallback */}
      {canDisplayImage && resolvedMediaUrl ? (
        <div
          className={`relative w-full h-full flex items-center justify-center transition-transform duration-500 ease-out ${
            hasMosaicOverlay || hasDirectSlider ? '' : 'group-hover:scale-[1.02]'
          } ${
            resolvedFit === 'contain'
              ? hasMosaicOverlay || useCharcoalStudioBackdrop
                ? 'p-1.5 sm:p-2'
                : 'p-2.5 sm:p-3.5'
              : ''
          }`}
        >
          {hasDirectSlider && activeNavItem?.mediaSrc ? (
            <img
              key={activeNavItem.id}
              src={activeNavItem.mediaSrc}
              alt={resolvedAlt}
              referrerPolicy="no-referrer"
              onError={handleImageError}
              className={`w-full h-full select-none animate-tab-fade ${
                activeNavItem.mediaFit === 'cover' ? 'object-cover' : 'object-contain'
              } ${activeNavItem.mediaClassName || ''}`}
            />
          ) : hasMosaicOverlay && activeMosaicItem?.mediaSrc && !failedUrls[activeMosaicItem.mediaSrc] ? (
            <img
              src={activeMosaicItem.mediaSrc}
              alt={activeMosaicItem.imageAlt || resolvedAlt}
              referrerPolicy="no-referrer"
              onError={() => {
                const src = activeMosaicItem.mediaSrc;
                if (src) {
                  setFailedUrls((prev) => ({ ...prev, [src]: true }));
                }
              }}
              className={`w-full h-full select-none transition-all duration-300 ease-out ${
                activeMosaicItem.mediaFit === 'cover' ? 'object-cover' : 'object-contain'
              } ${activeMosaicItem.mediaClassName || ''}`}
            />
          ) : hasMosaicOverlay && activeMosaicItem?.mosaicCell ? (
            <div className="relative w-full max-h-full aspect-[303/194] overflow-hidden bg-white">
              <img
                src={primaryMediaUrl}
                alt={activeMosaicItem.imageAlt || resolvedAlt}
                referrerPolicy="no-referrer"
                onError={handleImageError}
                className={`absolute w-[200%] max-w-none h-[300%] max-h-none select-none transition-all duration-300 ease-out ${
                  MOSAIC_COL_CLASS[activeMosaicItem.mosaicCell.col]
                } ${MOSAIC_ROW_CLASS[activeMosaicItem.mosaicCell.row]}`}
              />
            </div>
          ) : hasMosaicOverlay && primaryMediaUrl ? (
            <div className="relative h-full max-w-full aspect-[606/583]">
              <img
                src={primaryMediaUrl}
                alt={resolvedAlt}
                referrerPolicy="no-referrer"
                onError={handleImageError}
                className="w-full h-full object-contain select-none"
              />
              <div
                role="group"
                aria-label={`Seleccionar equipo del mosaico de ${product.name}`}
                className="absolute inset-0 grid grid-cols-2 grid-rows-3"
              >
                {mosaicItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectSubEquipment?.(item.id)}
                    aria-label={`Ver ${item.name}`}
                    className="relative text-left transition-all duration-200 cursor-pointer hover:ring-2 hover:ring-inset hover:ring-[var(--accent-emerald)]/70 hover:bg-[var(--accent-emerald)]/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-emerald)]"
                  >
                    <span className="absolute bottom-1 left-1 inline-flex items-center justify-center min-w-[20px] h-[20px] px-1 rounded-md text-[10.5px] font-mono font-semibold leading-none bg-[#0c120e]/85 text-white shadow-sm">
                      {item.index}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <img
              src={resolvedMediaUrl}
              alt={resolvedAlt}
              referrerPolicy="no-referrer"
              onError={handleImageError}
              className={`w-full h-full ${
                resolvedFit === 'contain' ? 'object-contain' : 'object-cover'
              }`}
            />
          )}
        </div>
      ) : (
        <div className="relative w-full h-full flex items-center justify-center p-3 sm:p-4 transition-transform duration-500 ease-out group-hover:scale-[1.03]">
          <TechnicalDiagram brandId={brandId} productCode={product.code} />
        </div>
      )}

      {/* Subtle navigation arrows for slider / mosaic products */}
      {(hasDirectSlider || (canDisplayImage && hasMosaicOverlay)) && navItems.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => stepSlider(-1)}
            aria-label="Equipo anterior"
            className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#0c120e]/80 hover:bg-[#0c120e] text-white border border-white/20 backdrop-blur-sm flex items-center justify-center transition-colors shadow-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-emerald)]"
          >
            <ChevronLeft className="w-4.5 h-4.5" strokeWidth={2.2} />
          </button>
          <button
            type="button"
            onClick={() => stepSlider(1)}
            aria-label="Siguiente equipo"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#0c120e]/80 hover:bg-[#0c120e] text-white border border-white/20 backdrop-blur-sm flex items-center justify-center transition-colors shadow-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-emerald)]"
          >
            <ChevronRight className="w-4.5 h-4.5" strokeWidth={2.2} />
          </button>
        </>
      )}

      {/* Slide counter (and optional return-to-mosaic control when a mosaic overview exists) */}
      {activeNavItem && (hasDirectSlider || (canDisplayImage && hasMosaicOverlay)) && (
        <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
          <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-[#0c120e]/85 text-white font-mono text-[11px] font-medium leading-none backdrop-blur-sm tabular-nums shadow-sm">
            {activeNavIdx + 1} / {navItems.length} · {activeNavItem.shortLabel}
          </span>
          {hasMosaicOverlay && onClearSubEquipment && (
            <button
              type="button"
              onClick={onClearSubEquipment}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/95 dark:bg-[#0c120e]/92 border border-[var(--border-strong)] text-[var(--ink-primary)] font-mono text-[11px] font-semibold leading-none backdrop-blur-sm hover:border-[var(--accent-emerald)] transition-colors cursor-pointer shadow-sm"
            >
              <Grid2x2 className="w-3 h-3 text-[var(--accent-emerald)] shrink-0" strokeWidth={2.1} />
              <span>Ver los 6</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
};

const TechnicalDiagram: React.FC<{ brandId: BrandId; productCode: string }> = ({
  brandId,
  productCode,
}) => {
  const uid = useId().replace(/:/g, '');

  switch (productCode) {
    /* 1. Inseyets — Dual-device unified extraction console */
    case 'CB-INS':
      return (
        <svg viewBox="0 0 320 180" fill="none" className="w-full h-full" aria-hidden="true">
          {/* Connecting signal bus */}
          <path d="M98 90 H142 M178 90 H222" stroke="var(--accent-emerald)" strokeWidth="1.6" strokeDasharray="4 3" />
          {/* Left smartphone (iOS) */}
          <rect x="44" y="34" width="54" height="112" rx="9" fill="var(--bg-inset)" stroke="var(--border-strong)" strokeWidth="1.6" />
          <rect x="61" y="42" width="20" height="3.5" rx="1.75" fill="var(--ink-subtle)" fillOpacity="0.45" />
          <rect x="52" y="54" width="38" height="24" rx="4" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
          <rect x="56" y="61" width="18" height="3" rx="1.5" fill="var(--accent-emerald)" fillOpacity="0.85" />
          <rect x="56" y="68" width="26" height="2.5" rx="1.25" fill="var(--ink-subtle)" fillOpacity="0.45" />
          <rect x="52" y="86" width="38" height="5" rx="2.5" fill="var(--accent-emerald)" fillOpacity="0.22" />
          <rect x="52" y="86" width="27" height="5" rx="2.5" fill="var(--accent-emerald)" />
          <rect x="52" y="99" width="38" height="3" rx="1.5" fill="var(--ink-subtle)" fillOpacity="0.3" />
          <rect x="52" y="106" width="30" height="3" rx="1.5" fill="var(--ink-subtle)" fillOpacity="0.22" />
          <circle cx="71" cy="134" r="4" stroke="var(--border-strong)" strokeWidth="1.2" />

          {/* Central extraction hub */}
          <rect x="132" y="54" width="56" height="72" rx="12" fill="var(--bg-surface)" stroke="var(--accent-emerald)" strokeWidth="1.6" />
          <circle cx="160" cy="84" r="14" stroke="var(--accent-emerald)" strokeWidth="1.4" strokeOpacity="0.35" />
          <circle cx="160" cy="84" r="8" fill="var(--accent-emerald)" fillOpacity="0.18" />
          {/* Signature spark dot */}
          <path d="M160 76.5 Q161 83 167.5 84 Q161 85 160 91.5 Q159 85 152.5 84 Q159 83 160 76.5 Z" fill="#E04A1A" />
          <rect x="144" y="107" width="32" height="3.5" rx="1.75" fill="var(--ink-primary)" fillOpacity="0.7" />
          <rect x="149" y="114" width="22" height="2.5" rx="1.25" fill="var(--accent-emerald)" fillOpacity="0.85" />

          {/* Right smartphone (Android) */}
          <rect x="222" y="34" width="54" height="112" rx="9" fill="var(--bg-inset)" stroke="var(--border-strong)" strokeWidth="1.6" />
          <circle cx="249" cy="43" r="2.2" fill="var(--ink-subtle)" fillOpacity="0.45" />
          <rect x="230" y="54" width="38" height="34" rx="4" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
          <path d="M236 74 L244 66 L250 72 L259 62" stroke="var(--accent-cyan)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="230" y="96" width="38" height="5" rx="2.5" fill="var(--accent-cyan)" fillOpacity="0.2" />
          <rect x="230" y="96" width="32" height="5" rx="2.5" fill="var(--accent-cyan)" />
          <rect x="230" y="109" width="34" height="3" rx="1.5" fill="var(--ink-subtle)" fillOpacity="0.3" />
          <rect x="230" y="116" width="26" height="3" rx="1.5" fill="var(--ink-subtle)" fillOpacity="0.22" />
          <rect x="240" y="135" width="18" height="2.5" rx="1.25" fill="var(--border-strong)" />

          {/* Footer status rail */}
          <rect x="116" y="146" width="88" height="16" rx="8" fill="var(--bg-inset)" stroke="var(--border-subtle)" />
          <circle cx="129" cy="154" r="2.6" fill="var(--accent-emerald)" />
          <rect x="137" y="152.5" width="54" height="3" rx="1.5" fill="var(--ink-muted)" fillOpacity="0.55" />
        </svg>
      );

    /* 2. Physical Analyzer — Laptop decoding dashboard */
    case 'CB-PA':
      return (
        <svg viewBox="0 0 320 180" fill="none" className="w-full h-full" aria-hidden="true">
          {/* Laptop screen */}
          <rect x="46" y="24" width="228" height="122" rx="9" fill="var(--bg-inset)" stroke="var(--border-strong)" strokeWidth="1.6" />
          {/* Top bar */}
          <rect x="54" y="32" width="212" height="14" rx="3" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
          <circle cx="63" cy="39" r="2.1" fill="var(--accent-emerald)" />
          <rect x="70" y="37.5" width="46" height="3" rx="1.5" fill="var(--ink-primary)" fillOpacity="0.5" />
          <rect x="218" y="36.5" width="40" height="5" rx="2.5" fill="var(--accent-cyan)" fillOpacity="0.25" />

          {/* Left artifact tree */}
          <rect x="54" y="52" width="56" height="86" rx="4" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
          {[62, 74, 86, 98, 110, 122].map((y, idx) => (
            <React.Fragment key={y}>
              <rect x="61" y={y} width="5" height="5" rx="1.2" fill={idx === 1 ? 'var(--accent-emerald)' : 'var(--ink-subtle)'} fillOpacity={idx === 1 ? 1 : 0.4} />
              <rect x="70" y={y + 1.2} width={idx % 2 === 0 ? 32 : 24} height="2.6" rx="1.3" fill="var(--ink-muted)" fillOpacity={idx === 1 ? 0.85 : 0.4} />
            </React.Fragment>
          ))}

          {/* Right decoded grid + timeline */}
          <rect x="116" y="52" width="150" height="52" rx="4" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
          {[124, 158, 192, 226].map((x, idx) => (
            <rect
              key={x}
              x={x}
              y="60"
              width="28"
              height="24"
              rx="3"
              fill={idx % 2 === 0 ? 'var(--accent-emerald)' : 'var(--accent-cyan)'}
              fillOpacity={0.18}
              stroke={idx % 2 === 0 ? 'var(--accent-emerald)' : 'var(--accent-cyan)'}
              strokeOpacity={0.45}
            />
          ))}
          <rect x="124" y="92" width="132" height="4" rx="2" fill="var(--bg-inset)" />
          <rect x="124" y="92" width="84" height="4" rx="2" fill="var(--accent-emerald)" fillOpacity="0.8" />

          {/* Bottom timeline strip */}
          <rect x="116" y="110" width="150" height="28" rx="4" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
          <path d="M126 128 H256" stroke="var(--border-strong)" strokeWidth="1.2" />
          {[140, 168, 194, 220, 244].map((x, i) => (
            <circle key={x} cx={x} cy="128" r={i === 2 ? 4 : 2.8} fill={i === 2 ? 'var(--accent-emerald)' : 'var(--accent-cyan)'} />
          ))}
          <rect x="126" y="116" width="52" height="3" rx="1.5" fill="var(--ink-primary)" fillOpacity="0.5" />

          {/* Laptop base */}
          <path d="M32 146 H288 L279 156 H41 Z" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.4" />
          <rect x="136" y="146" width="48" height="4" rx="2" fill="var(--border-strong)" />
        </svg>
      );

    /* 3. Digital Collector — Desktop triage & imaging workstation */
    case 'CB-DC':
      return (
        <svg viewBox="0 0 320 180" fill="none" className="w-full h-full" aria-hidden="true">
          {/* Monitor frame */}
          <rect x="52" y="20" width="216" height="122" rx="8" fill="var(--bg-inset)" stroke="var(--border-strong)" strokeWidth="1.6" />
          <rect x="60" y="28" width="200" height="106" rx="4" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
          {/* Header */}
          <rect x="60" y="28" width="200" height="15" rx="4" fill="var(--bg-inset)" />
          <circle cx="70" cy="35.5" r="2.2" fill="var(--accent-emerald)" />
          <circle cx="78" cy="35.5" r="2.2" fill="var(--accent-cyan)" />
          <rect x="90" y="34" width="60" height="3" rx="1.5" fill="var(--ink-muted)" fillOpacity="0.5" />

          {/* File list / drives */}
          {[52, 66, 80, 94, 108].map((y, idx) => (
            <React.Fragment key={y}>
              <rect x="70" y={y} width="180" height="9.5" rx="2" fill="var(--bg-inset)" fillOpacity={idx === 1 ? 0.95 : 0.55} />
              <rect x="75" y={y + 3} width="26" height="3.2" rx="1.6" fill={idx === 1 ? 'var(--accent-emerald)' : 'var(--ink-primary)'} fillOpacity={0.65} />
              <rect x="108" y={y + 3} width="68" height="3.2" rx="1.6" fill="var(--ink-subtle)" fillOpacity="0.4" />
              <rect x="188" y={y + 3} width={idx === 0 ? 52 : idx === 1 ? 44 : 36} height="3.2" rx="1.6" fill={idx < 2 ? 'var(--accent-cyan)' : 'var(--accent-emerald)'} fillOpacity={0.7} />
            </React.Fragment>
          ))}

          {/* Bottom imaging progress bar */}
          <rect x="70" y="122" width="180" height="5" rx="2.5" fill="var(--bg-inset)" />
          <rect x="70" y="122" width="142" height="5" rx="2.5" fill="var(--accent-emerald)" />

          {/* Monitor stand */}
          <path d="M144 142 H176 L184 156 H136 Z" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.4" />
          <rect x="122" y="156" width="76" height="4" rx="2" fill="var(--border-strong)" />
        </svg>
      );

    /* 4. Pathfinder — Link-analysis intelligence network graph */
    case 'CB-PF':
      return (
        <svg viewBox="0 0 320 180" fill="none" className="w-full h-full" aria-hidden="true">
          {/* Correlation edges */}
          <path d="M160 88 L88 50 M160 88 L236 52 M160 88 L82 130 M160 88 L238 128 M88 50 L236 52 M88 50 L82 130 M236 52 L238 128" stroke="var(--border-strong)" strokeWidth="1.35" />
          <path d="M160 88 L88 50 M160 88 L238 128" stroke="var(--accent-emerald)" strokeWidth="1.8" />
          <path d="M160 88 L236 52" stroke="var(--accent-cyan)" strokeWidth="1.8" strokeDasharray="4 3" />

          {/* Ambient radar ring */}
          <circle cx="160" cy="88" r="56" stroke="var(--accent-emerald)" strokeOpacity="0.18" strokeDasharray="5 4" />

          {/* Central focal entity node */}
          <circle cx="160" cy="88" r="22" fill="var(--bg-surface)" stroke="var(--accent-emerald)" strokeWidth="2" />
          <circle cx="160" cy="88" r="10" fill="var(--accent-emerald)" fillOpacity="0.22" />
          <circle cx="160" cy="88" r="4.5" fill="var(--accent-emerald)" />

          {/* Surrounding entity nodes */}
          {[
            { cx: 88, cy: 50, color: 'var(--accent-cyan)' },
            { cx: 236, cy: 52, color: 'var(--accent-cyan)' },
            { cx: 82, cy: 130, color: 'var(--ink-muted)' },
            { cx: 238, cy: 128, color: 'var(--accent-emerald)' },
          ].map((node) => (
            <g key={`${node.cx}-${node.cy}`}>
              <circle cx={node.cx} cy={node.cy} r="14" fill="var(--bg-inset)" stroke={node.color} strokeWidth="1.6" />
              <circle cx={node.cx} cy={node.cy} r="4.5" fill={node.color} />
            </g>
          ))}

          {/* Micro callout chips */}
          <rect x="122" y="138" width="76" height="18" rx="9" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
          <circle cx="135" cy="147" r="2.6" fill="var(--accent-emerald)" />
          <rect x="142" y="145.5" width="46" height="3" rx="1.5" fill="var(--ink-muted)" fillOpacity="0.65" />
        </svg>
      );

    /* 5. Inspector — AI media categorization & computer artifacts */
    case 'CB-ISP':
      return (
        <svg viewBox="0 0 320 180" fill="none" className="w-full h-full" aria-hidden="true">
          <rect x="44" y="24" width="232" height="132" rx="9" fill="var(--bg-inset)" stroke="var(--border-strong)" strokeWidth="1.6" />
          {/* Top search/filter bar */}
          <rect x="54" y="34" width="212" height="18" rx="4" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
          <circle cx="66" cy="43" r="3.5" stroke="var(--accent-emerald)" strokeWidth="1.5" />
          <rect x="76" y="41.5" width="78" height="3" rx="1.5" fill="var(--ink-muted)" fillOpacity="0.5" />
          <rect x="218" y="39" width="40" height="8" rx="4" fill="var(--accent-emerald)" fillOpacity="0.2" />

          {/* AI categorized media grid */}
          {[
            { x: 54, y: 60, active: true, color: 'var(--accent-emerald)' },
            { x: 109, y: 60, active: false, color: 'var(--ink-subtle)' },
            { x: 164, y: 60, active: true, color: 'var(--accent-cyan)' },
            { x: 219, y: 60, active: false, color: 'var(--ink-subtle)' },
          ].map((tile) => (
            <g key={tile.x}>
              <rect
                x={tile.x}
                y={tile.y}
                width="47"
                height="38"
                rx="4"
                fill="var(--bg-surface)"
                stroke={tile.active ? tile.color : 'var(--border-subtle)'}
                strokeWidth={tile.active ? 1.5 : 1}
              />
              <rect
                x={tile.x + 8}
                y={tile.y + 8}
                width="31"
                height="16"
                rx="2"
                fill={tile.color}
                fillOpacity={tile.active ? 0.2 : 0.1}
              />
              <rect x={tile.x + 8} y={tile.y + 29} width="22" height="2.6" rx="1.3" fill="var(--ink-muted)" fillOpacity="0.5" />
            </g>
          ))}

          {/* Browser / download rows */}
          <rect x="54" y="106" width="212" height="40" rx="4" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
          {[114, 126, 138].map((y, idx) => (
            <React.Fragment key={y}>
              <circle cx="66" cy={y} r="2.2" fill={idx === 0 ? 'var(--accent-emerald)' : 'var(--accent-cyan)'} />
              <rect x="74" y={y - 1.5} width={idx === 0 ? 110 : idx === 1 ? 86 : 98} height="3" rx="1.5" fill="var(--ink-primary)" fillOpacity={0.55 - idx * 0.1} />
              <rect x="218" y={y - 1.5} width="38" height="3" rx="1.5" fill="var(--ink-subtle)" fillOpacity="0.35" />
            </React.Fragment>
          ))}
        </svg>
      );

    /* 6. Soluciones Criptográficas — Blockchain ledger tracing */
    case 'CB-CRP':
      return (
        <svg viewBox="0 0 320 180" fill="none" className="w-full h-full" aria-hidden="true">
          {/* Trace lines */}
          <path d="M92 64 H134 M186 64 H228 M160 88 V112 M100 132 H134 M186 132 H222" stroke="var(--accent-cyan)" strokeWidth="1.6" />
          <path d="M92 64 L134 132" stroke="var(--accent-emerald)" strokeWidth="1.6" strokeDasharray="4 3" />

          {/* Ledger blocks */}
          {[
            { x: 40, y: 42, stroke: 'var(--border-strong)', badge: 'var(--accent-cyan)' },
            { x: 134, y: 42, stroke: 'var(--accent-emerald)', badge: 'var(--accent-emerald)' },
            { x: 228, y: 42, stroke: 'var(--border-strong)', badge: '#E04A1A' },
            { x: 48, y: 110, stroke: 'var(--border-strong)', badge: 'var(--accent-cyan)' },
            { x: 134, y: 110, stroke: 'var(--accent-cyan)', badge: 'var(--accent-cyan)' },
            { x: 222, y: 110, stroke: 'var(--accent-emerald)', badge: 'var(--accent-emerald)' },
          ].map((blk) => (
            <g key={`${blk.x}-${blk.y}`}>
              <rect x={blk.x} y={blk.y} width="52" height="44" rx="7" fill="var(--bg-surface)" stroke={blk.stroke} strokeWidth="1.5" />
              <circle cx={blk.x + 14} cy={blk.y + 15} r="4.5" fill={blk.badge} fillOpacity="0.24" stroke={blk.badge} strokeWidth="1.3" />
              <rect x={blk.x + 24} y={blk.y + 13.5} width="18" height="3" rx="1.5" fill="var(--ink-primary)" fillOpacity="0.6" />
              <rect x={blk.x + 10} y={blk.y + 27} width="32" height="2.8" rx="1.4" fill="var(--ink-subtle)" fillOpacity="0.45" />
              <rect x={blk.x + 10} y={blk.y + 33} width="22" height="2.6" rx="1.3" fill="var(--accent-emerald)" fillOpacity="0.6" />
            </g>
          ))}
        </svg>
      );

    /* 7. Búsqueda Inteligente — OSINT identity matching results */
    case 'CB-BI':
      return (
        <svg viewBox="0 0 320 180" fill="none" className="w-full h-full" aria-hidden="true">
          {/* Search bar */}
          <rect x="44" y="24" width="232" height="26" rx="13" fill="var(--bg-surface)" stroke="var(--accent-emerald)" strokeWidth="1.5" />
          <circle cx="63" cy="37" r="5" stroke="var(--accent-emerald)" strokeWidth="1.7" />
          <path d="M67 41 L71 45" stroke="var(--accent-emerald)" strokeWidth="1.7" strokeLinecap="round" />
          <rect x="80" y="35" width="96" height="4" rx="2" fill="var(--ink-primary)" fillOpacity="0.6" />
          <rect x="224" y="30" width="44" height="14" rx="7" fill="var(--accent-emerald)" fillOpacity="0.22" />

          {/* Result profile cards */}
          {[62, 96, 130].map((y, idx) => (
            <g key={y}>
              <rect
                x="44"
                y={y}
                width="232"
                height="26"
                rx="6"
                fill="var(--bg-inset)"
                stroke={idx === 0 ? 'var(--accent-emerald)' : 'var(--border-subtle)'}
                strokeWidth={idx === 0 ? 1.4 : 1}
              />
              <circle cx="62" cy={y + 13} r="7.5" fill={idx === 0 ? 'var(--accent-emerald)' : 'var(--accent-cyan)'} fillOpacity="0.22" />
              <circle cx="62" cy={y + 11.2} r="2.4" fill={idx === 0 ? 'var(--accent-emerald)' : 'var(--accent-cyan)'} />
              <path d={`M57.5 ${y + 17.5} C58.5 ${y + 14.8} 65.5 ${y + 14.8} 66.5 ${y + 17.5}`} fill={idx === 0 ? 'var(--accent-emerald)' : 'var(--accent-cyan)'} />
              <rect x="78" y={y + 8} width={idx === 0 ? 84 : idx === 1 ? 68 : 74} height="3.2" rx="1.6" fill="var(--ink-primary)" fillOpacity="0.72" />
              <rect x="78" y={y + 15} width={idx === 0 ? 112 : 92} height="2.6" rx="1.3" fill="var(--ink-subtle)" fillOpacity="0.45" />
              <rect x="224" y={y + 9} width="40" height="8" rx="4" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
            </g>
          ))}
        </svg>
      );

    /* 8. Cellebrite Commander — Fleet supervision & KPI console */
    case 'CB-CMD':
      return (
        <svg viewBox="0 0 320 180" fill="none" className="w-full h-full" aria-hidden="true">
          <rect x="44" y="24" width="232" height="132" rx="9" fill="var(--bg-inset)" stroke="var(--border-strong)" strokeWidth="1.6" />
          {/* Top KPI strip */}
          {[54, 128, 202].map((x, idx) => (
            <g key={x}>
              <rect x={x} y="36" width="64" height="36" rx="5" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
              <rect x={x + 9} y="45" width="26" height="2.6" rx="1.3" fill="var(--ink-subtle)" fillOpacity="0.5" />
              <rect
                x={x + 9}
                y="54"
                width={idx === 0 ? 34 : idx === 1 ? 24 : 30}
                height="9"
                rx="2"
                fill={idx === 1 ? 'var(--accent-cyan)' : 'var(--accent-emerald)'}
                fillOpacity={0.85}
              />
            </g>
          ))}

          {/* Bar chart + active station list */}
          <rect x="54" y="80" width="130" height="66" rx="5" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
          {[68, 86, 104, 122, 140, 158].map((x, i) => {
            const h = [20, 34, 26, 44, 30, 38][i];
            return (
              <rect
                key={x}
                x={x}
                y={134 - h}
                width="11"
                height={h}
                rx="2.5"
                fill={i === 3 ? 'var(--accent-emerald)' : 'var(--accent-cyan)'}
                fillOpacity={i === 3 ? 0.95 : 0.45}
              />
            );
          })}

          <rect x="192" y="80" width="74" height="66" rx="5" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
          {[94, 110, 126].map((y, idx) => (
            <g key={y}>
              <circle cx="204" cy={y} r="3" fill={idx === 2 ? 'var(--accent-cyan)' : 'var(--accent-emerald)'} />
              <rect x="212" y={y - 1.5} width="44" height="3" rx="1.5" fill="var(--ink-muted)" fillOpacity="0.55" />
            </g>
          ))}
        </svg>
      );

    /* 9. Endpoint Inspector — Remote multi-platform network hub */
    case 'CB-EPI':
      return (
        <svg viewBox="0 0 320 180" fill="none" className="w-full h-full" aria-hidden="true">
          {/* Spokes from central hub */}
          <path d="M160 90 L72 48 M160 90 L248 48 M160 90 L72 132 M160 90 L248 132 M160 90 V28" stroke="var(--accent-emerald)" strokeWidth="1.4" strokeDasharray="4 3" />

          {/* Central hub */}
          <rect x="128" y="64" width="64" height="52" rx="10" fill="var(--bg-surface)" stroke="var(--accent-emerald)" strokeWidth="1.8" />
          <circle cx="160" cy="86" r="9" fill="var(--accent-emerald)" fillOpacity="0.2" stroke="var(--accent-emerald)" strokeWidth="1.4" />
          <rect x="142" y="102" width="36" height="3" rx="1.5" fill="var(--ink-primary)" fillOpacity="0.65" />

          {/* Cloud top node */}
          <rect x="134" y="14" width="52" height="22" rx="11" fill="var(--bg-inset)" stroke="var(--accent-cyan)" strokeWidth="1.4" />
          <rect x="146" y="23.5" width="28" height="3" rx="1.5" fill="var(--accent-cyan)" fillOpacity="0.8" />

          {/* Remote endpoint boxes */}
          {[
            { x: 34, y: 30, label: 'iOS' },
            { x: 224, y: 30, label: 'macOS' },
            { x: 34, y: 118, label: 'Android' },
            { x: 224, y: 118, label: 'Windows' },
          ].map((ep) => (
            <g key={ep.label}>
              <rect x={ep.x} y={ep.y} width="62" height="32" rx="6" fill="var(--bg-inset)" stroke="var(--border-strong)" strokeWidth="1.35" />
              <circle cx={ep.x + 12} cy={ep.y + 16} r="3" fill="var(--accent-emerald)" />
              <text
                x={ep.x + 20}
                y={ep.y + 19.5}
                fill="var(--ink-primary)"
                fontFamily="var(--font-mono)"
                fontSize="8.5"
                fontWeight="500"
              >
                {ep.label}
              </text>
            </g>
          ))}
        </svg>
      );

    /* =====================================================================
       Regula — 9 bespoke optical, document & forensic hardware illustrations
       ===================================================================== */

    /* R1. Software de verificación de identidad digital (SDK) */
    case 'RG-IDV':
      return (
        <svg viewBox="0 0 320 180" fill="none" className="w-full h-full" aria-hidden="true">
          {/* Mobile SDK frame */}
          <rect x="64" y="20" width="76" height="140" rx="11" fill="var(--bg-inset)" stroke="var(--border-strong)" strokeWidth="1.6" />
          <rect x="74" y="36" width="56" height="38" rx="5" fill="var(--bg-surface)" stroke="#8E4CF0" strokeWidth="1.4" />
          <rect x="81" y="45" width="16" height="20" rx="2.5" fill="#8E4CF0" fillOpacity="0.22" />
          <rect x="102" y="47" width="21" height="3" rx="1.5" fill="var(--ink-primary)" fillOpacity="0.6" />
          <rect x="102" y="54" width="16" height="2.5" rx="1.25" fill="var(--ink-subtle)" fillOpacity="0.45" />
          <circle cx="102" cy="102" r="14" fill="var(--bg-surface)" stroke="var(--accent-emerald)" strokeWidth="1.6" />
          <path d="M96 102 L100 106 L109 97" stroke="var(--accent-emerald)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="80" y="128" width="44" height="8" rx="4" fill="var(--accent-emerald)" fillOpacity="0.25" />

          {/* API verification arrow */}
          <path d="M148 90 H176" stroke="#8E4CF0" strokeWidth="1.6" strokeDasharray="4 3" />

          {/* Verified ID card output */}
          <rect x="180" y="44" width="84" height="92" rx="8" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.4" />
          <rect x="192" y="56" width="60" height="30" rx="4" fill="var(--bg-inset)" stroke="var(--border-subtle)" />
          <line x1="192" y1="71" x2="252" y2="71" stroke="#A66FFF" strokeWidth="1.6" />
          <rect x="192" y="96" width="54" height="4" rx="2" fill="var(--ink-primary)" fillOpacity="0.55" />
          <rect x="192" y="106" width="38" height="3.5" rx="1.75" fill="var(--ink-subtle)" fillOpacity="0.4" />
          <rect x="192" y="118" width="46" height="8" rx="4" fill="var(--accent-emerald)" fillOpacity="0.22" />
        </svg>
      );

    /* R2. Lectores de Documentos */
    case 'RG-DOC':
      return (
        <svg viewBox="0 0 320 180" fill="none" className="w-full h-full" aria-hidden="true">
          {/* Desktop multispectral reader body */}
          <path d="M62 126 L88 68 H232 L258 126 Z" fill="var(--bg-inset)" stroke="var(--border-strong)" strokeWidth="1.6" />
          <rect x="62" y="126" width="196" height="20" rx="5" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.5" />
          {/* Glowing scanning glass bed */}
          <polygon points="104,78 216,78 232,116 88,116" fill="var(--bg-surface)" stroke="#8E4CF0" strokeWidth="1.5" />
          {/* Document outline inside glass */}
          <rect x="128" y="84" width="64" height="26" rx="3" fill="#8E4CF0" fillOpacity="0.14" stroke="var(--accent-cyan)" strokeWidth="1.2" />
          {/* Spectral scan beam */}
          <line x1="94" y1="97" x2="226" y2="97" stroke="var(--accent-emerald)" strokeWidth="2" />
          {/* Multi-wavelength indicators (UV / White / IR) */}
          {[
            { cx: 132, color: '#8E4CF0', label: 'UV' },
            { cx: 160, color: 'var(--accent-emerald)', label: 'VIS' },
            { cx: 188, color: 'var(--accent-cyan)', label: 'IR' },
          ].map((led) => (
            <g key={led.label}>
              <circle cx={led.cx} cy="48" r="10" fill="var(--bg-surface)" stroke={led.color} strokeWidth="1.3" />
              <text
                x={led.cx}
                y="51"
                textAnchor="middle"
                fill={led.color}
                fontFamily="var(--font-mono)"
                fontSize="7"
                fontWeight="600"
              >
                {led.label}
              </text>
              <line x1={led.cx} y1="58" x2={led.cx} y2="78" stroke={led.color} strokeWidth="1" strokeDasharray="2 2" strokeOpacity="0.6" />
            </g>
          ))}
        </svg>
      );

    /* R3. Dispositivos Magneto-ópticos */
    case 'RG-MOI':
      return (
        <svg viewBox="0 0 320 180" fill="none" className="w-full h-full" aria-hidden="true">
          {/* Magnetic field concentric waves */}
          <ellipse cx="160" cy="90" rx="108" ry="52" stroke="#8E4CF0" strokeOpacity="0.22" strokeWidth="1.2" strokeDasharray="5 4" />
          <ellipse cx="160" cy="90" rx="76" ry="38" stroke="var(--accent-cyan)" strokeOpacity="0.35" strokeWidth="1.4" />
          {/* Handheld optical head */}
          <rect x="92" y="54" width="136" height="72" rx="12" fill="var(--bg-inset)" stroke="var(--border-strong)" strokeWidth="1.6" />
          <circle cx="160" cy="90" r="26" fill="var(--bg-surface)" stroke="#8E4CF0" strokeWidth="1.8" />
          {/* Revealed hidden engraved character pattern */}
          <path d="M144 96 C150 78 170 78 176 96" stroke="var(--accent-emerald)" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M146 86 H174" stroke="var(--accent-cyan)" strokeWidth="1.6" strokeDasharray="3 2" />
          <circle cx="160" cy="90" r="5" fill="#8E4CF0" fillOpacity="0.35" />
          {/* Sensor indicator dots */}
          <circle cx="110" cy="70" r="3" fill="var(--accent-emerald)" />
          <circle cx="210" cy="70" r="3" fill="var(--accent-cyan)" />
        </svg>
      );

    /* R4. Sistema de Referencia de Información (SRI) */
    case 'RG-SRI':
      return (
        <svg viewBox="0 0 320 180" fill="none" className="w-full h-full" aria-hidden="true">
          {/* Database cylinders on left */}
          <rect x="44" y="42" width="66" height="96" rx="8" fill="var(--bg-inset)" stroke="var(--border-strong)" strokeWidth="1.5" />
          {[64, 90, 116].map((y, idx) => (
            <g key={y}>
              <ellipse cx="77" cy={y - 8} rx="22" ry="7" fill="var(--bg-surface)" stroke={idx === 0 ? '#8E4CF0' : 'var(--accent-cyan)'} strokeWidth="1.3" />
              <line x1="55" y1={y - 2} x2="99" y2={y - 2} stroke="var(--border-subtle)" />
            </g>
          ))}
          <path d="M110 90 H136" stroke="var(--accent-emerald)" strokeWidth="1.6" strokeDasharray="3 3" />

          {/* Reference card catalog grid */}
          <rect x="136" y="34" width="140" height="112" rx="8" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.5" />
          {[
            { x: 148, y: 46, c: '#8E4CF0' },
            { x: 210, y: 46, c: 'var(--accent-emerald)' },
            { x: 148, y: 94, c: 'var(--accent-cyan)' },
            { x: 210, y: 94, c: '#8E4CF0' },
          ].map((doc) => (
            <g key={`${doc.x}-${doc.y}`}>
              <rect x={doc.x} y={doc.y} width="54" height="38" rx="4" fill="var(--bg-inset)" stroke={doc.c} strokeOpacity="0.65" strokeWidth="1.2" />
              <rect x={doc.x + 6} y={doc.y + 8} width="14" height="16" rx="2" fill={doc.c} fillOpacity="0.24" />
              <rect x={doc.x + 24} y={doc.y + 10} width="22" height="3" rx="1.5" fill="var(--ink-primary)" fillOpacity="0.55" />
              <rect x={doc.x + 24} y={doc.y + 17} width="16" height="2.6" rx="1.3" fill="var(--ink-subtle)" fillOpacity="0.4" />
              <rect x={doc.x + 6} y={doc.y + 29} width="42" height="2.6" rx="1.3" fill={doc.c} fillOpacity="0.55" />
            </g>
          ))}
        </svg>
      );

    /* R5. Comparadores Espectrales de Video */
    case 'RG-VSC':
      return (
        <svg viewBox="0 0 320 180" fill="none" className="w-full h-full" aria-hidden="true">
          {/* Dual optical tower */}
          <rect x="64" y="24" width="192" height="106" rx="10" fill="var(--bg-inset)" stroke="var(--border-strong)" strokeWidth="1.6" />
          {/* Dual camera lenses */}
          <circle cx="132" cy="54" r="14" fill="var(--bg-surface)" stroke="#8E4CF0" strokeWidth="1.6" />
          <circle cx="132" cy="54" r="6" fill="#8E4CF0" fillOpacity="0.3" />
          <circle cx="188" cy="54" r="14" fill="var(--bg-surface)" stroke="var(--accent-cyan)" strokeWidth="1.6" />
          <circle cx="188" cy="54" r="6" fill="var(--accent-cyan)" fillOpacity="0.3" />
          {/* Converging spectral beams */}
          <path d="M132 68 L148 106 M188 68 L172 106" stroke="var(--accent-emerald)" strokeWidth="1.4" strokeDasharray="3 2" />
          {/* Illuminated document on motorized X-Y stage */}
          <rect x="116" y="96" width="88" height="24" rx="4" fill="var(--bg-surface)" stroke="var(--accent-emerald)" strokeWidth="1.4" />
          <rect x="128" y="103" width="64" height="10" rx="2" fill="var(--accent-emerald)" fillOpacity="0.16" />
          {/* Precision movable stage base */}
          <rect x="50" y="130" width="220" height="20" rx="5" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.5" />
          <path d="M88 140 H116 M204 140 H232" stroke="var(--ink-muted)" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="160" cy="140" r="3.5" fill="#8E4CF0" />
        </svg>
      );

    /* R6. Examen de VIN y Armas */
    case 'RG-VIN':
      return (
        <svg viewBox="0 0 320 180" fill="none" className="w-full h-full" aria-hidden="true">
          {/* Metallic stamped surface */}
          <rect x="44" y="48" width="232" height="62" rx="8" fill="var(--bg-inset)" stroke="var(--border-strong)" strokeWidth="1.6" />
          {/* Stamped alphanumeric serial slots */}
          <text
            x="160"
            y="87"
            textAnchor="middle"
            fill="var(--ink-primary)"
            fillOpacity="0.78"
            fontFamily="var(--font-mono)"
            fontSize="20"
            fontWeight="600"
            letterSpacing="0.18em"
          >
            VIN·9482X
          </text>
          {/* Eddy-current / magnetic scan sweep */}
          <rect x="108" y="38" width="68" height="82" rx="6" fill="#8E4CF0" fillOpacity="0.12" stroke="#8E4CF0" strokeWidth="1.6" strokeDasharray="4 3" />
          {/* Signal waveform readout below */}
          <rect x="44" y="124" width="232" height="32" rx="6" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
          <path d="M58 140 L84 140 L94 131 L104 149 L114 140 L144 140 L154 129 L164 150 L176 140 L262 140" stroke="var(--accent-emerald)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    /* R7. Microscopios y Lupas */
    case 'RG-MIC':
      return (
        <svg viewBox="0 0 320 180" fill="none" className="w-full h-full" aria-hidden="true">
          {/* Magnified inspection reticle */}
          <circle cx="152" cy="86" r="52" fill="var(--bg-inset)" stroke="var(--border-strong)" strokeWidth="2.4" />
          <circle cx="152" cy="86" r="42" fill="var(--bg-surface)" stroke="#8E4CF0" strokeWidth="1.4" strokeDasharray="4 3" />
          {/* Microprint & crosshair detail */}
          <path d="M116 86 H188 M152 50 V122" stroke="var(--accent-cyan)" strokeWidth="1" strokeOpacity="0.55" />
          <circle cx="152" cy="86" r="18" stroke="var(--accent-emerald)" strokeWidth="1.6" />
          <rect x="132" y="79" width="40" height="3" rx="1.5" fill="var(--ink-primary)" fillOpacity="0.55" />
          <rect x="136" y="86" width="32" height="2.8" rx="1.4" fill="#8E4CF0" fillOpacity="0.7" />
          <rect x="140" y="93" width="24" height="2.5" rx="1.25" fill="var(--accent-emerald)" fillOpacity="0.8" />
          {/* Ergonomic handle */}
          <path d="M192 122 L226 154" stroke="var(--border-strong)" strokeWidth="12" strokeLinecap="round" />
          <path d="M192 122 L226 154" stroke="var(--bg-surface)" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );

    /* R8. Mobile Workstation Regula 7310 */
    case 'RG-7310':
      return (
        <svg viewBox="0 0 320 180" fill="none" className="w-full h-full" aria-hidden="true">
          {/* Rugged field case silhouette */}
          <rect x="52" y="26" width="216" height="128" rx="12" fill="var(--bg-inset)" stroke="var(--border-strong)" strokeWidth="2" />
          {/* Reinforced corner bumpers */}
          <path d="M52 46 V38 Q52 26 64 26 H76 M244 26 H256 Q268 26 268 38 V46 M52 134 V142 Q52 154 64 154 H76 M244 154 H256 Q268 154 268 142 V134" stroke="var(--accent-emerald)" strokeWidth="2.4" strokeLinecap="round" />
          {/* Left biometric camera panel */}
          <rect x="68" y="42" width="76" height="96" rx="7" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
          <circle cx="106" cy="76" r="18" fill="#8E4CF0" fillOpacity="0.16" stroke="#8E4CF0" strokeWidth="1.5" />
          <circle cx="106" cy="76" r="7" fill="#8E4CF0" fillOpacity="0.45" />
          <rect x="82" y="108" width="48" height="4" rx="2" fill="var(--ink-primary)" fillOpacity="0.6" />
          <rect x="88" y="118" width="36" height="8" rx="4" fill="var(--accent-emerald)" fillOpacity="0.24" />
          {/* Right document slot */}
          <rect x="156" y="42" width="96" height="96" rx="7" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
          <rect x="168" y="54" width="72" height="52" rx="4" fill="var(--bg-inset)" stroke="var(--accent-cyan)" strokeWidth="1.3" />
          <line x1="168" y1="80" x2="240" y2="80" stroke="var(--accent-emerald)" strokeWidth="1.8" />
          <rect x="168" y="116" width="52" height="3.5" rx="1.75" fill="var(--ink-muted)" fillOpacity="0.55" />
        </svg>
      );

    /* R9. Forensic Light Kit Regula 3116 */
    case 'RG-3116':
      return (
        <svg viewBox="0 0 320 180" fill="none" className="w-full h-full" aria-hidden="true">
          {/* Forensic light source torch + beam cone */}
          <polygon points="104,76 238,34 238,118" fill="#8E4CF0" fillOpacity="0.14" />
          <polygon points="104,76 238,48 238,104" fill="var(--accent-cyan)" fillOpacity="0.14" />
          <rect x="44" y="64" width="60" height="24" rx="5" fill="var(--bg-inset)" stroke="var(--border-strong)" strokeWidth="1.6" />
          <rect x="94" y="58" width="12" height="36" rx="3" fill="var(--bg-surface)" stroke="#8E4CF0" strokeWidth="1.5" />
          {/* Filter goggles icon */}
          <g>
            <rect x="156" y="112" width="96" height="34" rx="12" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.5" />
            <circle cx="182" cy="129" r="10" fill="#E04A1A" fillOpacity="0.28" stroke="#E04A1A" strokeWidth="1.4" />
            <circle cx="226" cy="129" r="10" fill="var(--accent-emerald)" fillOpacity="0.25" stroke="var(--accent-emerald)" strokeWidth="1.4" />
            <path d="M192 129 H216" stroke="var(--border-strong)" strokeWidth="1.8" />
          </g>
          {/* Evidence capture lens */}
          <circle cx="242" cy="76" r="18" fill="var(--bg-surface)" stroke="var(--accent-emerald)" strokeWidth="1.6" />
          <circle cx="242" cy="76" r="7" fill="var(--accent-emerald)" fillOpacity="0.32" />
        </svg>
      );

    /* Reusable domain-accurate visuals for the remaining 4 brands */
    default:
      return <GenericBrandDiagram brandId={brandId} uid={uid} />;
  }
};

const GenericBrandDiagram: React.FC<{ brandId: BrandId; uid: string }> = ({
  brandId,
  uid,
}) => {
  switch (brandId) {
    case 'regula':
      return (
        <svg viewBox="0 0 320 180" fill="none" className="w-full h-full" aria-hidden="true">
          <rect x="64" y="34" width="192" height="112" rx="10" fill="var(--bg-inset)" stroke="var(--border-strong)" strokeWidth="1.5" />
          <rect x="80" y="50" width="54" height="68" rx="6" fill="var(--bg-surface)" stroke="#8E4CF0" strokeOpacity="0.65" />
          <circle cx="107" cy="76" r="11" fill="#8E4CF0" fillOpacity="0.22" />
          <path d="M90 105 C94 94 120 94 124 105" fill="#8E4CF0" fillOpacity="0.28" />
          {[56, 70, 84, 98].map((y, i) => (
            <rect key={y} x="148" y={y} width={i % 2 === 0 ? 90 : 66} height="4.5" rx="2.25" fill="var(--ink-muted)" fillOpacity={0.55 - i * 0.08} />
          ))}
          <rect x="80" y="128" width="160" height="6" rx="3" fill="var(--bg-surface)" />
          <line x1="64" y1="88" x2="256" y2="88" stroke="#A66FFF" strokeWidth="1.8" strokeDasharray="6 3" />
        </svg>
      );

    case 'neurotechnology':
      return (
        <svg viewBox="0 0 320 180" fill="none" className="w-full h-full" aria-hidden="true">
          <circle cx="160" cy="90" r="56" stroke="#377D68" strokeWidth="1.4" strokeOpacity="0.35" strokeDasharray="5 4" />
          <circle cx="160" cy="90" r="38" stroke="#377D68" strokeWidth="1.8" />
          <circle cx="160" cy="90" r="22" stroke="var(--accent-emerald)" strokeWidth="1.6" />
          <circle cx="160" cy="90" r="7" fill="var(--accent-emerald)" fillOpacity="0.45" />
          <path d="M96 52 H112 M96 52 V68 M224 52 H208 M224 52 V68 M96 128 H112 M96 128 V112 M224 128 H208 M224 128 V112" stroke="var(--ink-primary)" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'faro':
      return (
        <svg viewBox="0 0 320 180" fill="none" className="w-full h-full" aria-hidden="true">
          <polygon points="160,30 236,72 160,114 84,72" fill="var(--accent-cyan)" fillOpacity="0.12" stroke="var(--accent-cyan)" strokeWidth="1.5" />
          <polygon points="84,72 160,114 160,152 84,110" fill="var(--bg-inset)" stroke="var(--border-strong)" strokeWidth="1.4" />
          <polygon points="236,72 160,114 160,152 236,110" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.4" />
          <line x1="160" y1="30" x2="160" y2="152" stroke="var(--accent-emerald)" strokeWidth="1.4" strokeDasharray="4 3" />
          <circle cx="160" cy="72" r="4" fill="var(--accent-emerald)" />
        </svg>
      );

    case 'searchlight-cyber':
      return (
        <svg viewBox="0 0 320 180" fill="none" className="w-full h-full" aria-hidden="true">
          <polygon points="78,136 184,136 240,56" fill="#E03A10" fillOpacity="0.2" stroke="#E03A10" strokeWidth="1.5" />
          <circle cx="242" cy="40" r="8" fill="#E03A10" />
          <circle cx="160" cy="96" r="52" stroke="var(--border-strong)" strokeWidth="1.2" strokeDasharray="4 4" />
          <circle cx="146" cy="112" r="4" fill="var(--accent-emerald)" />
          <circle cx="192" cy="98" r="3.5" fill="var(--accent-cyan)" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 320 180" fill="none" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id={`dg-${uid}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="var(--accent-emerald)" stopOpacity="0.95" />
              <stop offset="100%" stopColor="var(--accent-cyan)" stopOpacity="0.95" />
            </linearGradient>
          </defs>
          <rect x="48" y="28" width="224" height="124" rx="10" fill="var(--bg-inset)" stroke="var(--border-strong)" strokeWidth="1.5" />
          <path d="M68 122 L114 88 L160 104 L208 58 L252 78" stroke={`url(#dg-${uid})`} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="68" y="46" width="84" height="6" rx="3" fill="var(--ink-primary)" fillOpacity="0.55" />
          {[68, 114, 160, 208, 252].map((cx, i) => (
            <circle key={cx} cx={cx} cy={[122, 88, 104, 58, 78][i]} r="4" fill={i === 3 ? 'var(--accent-emerald)' : 'var(--accent-cyan)'} />
          ))}
        </svg>
      );
  }
};
