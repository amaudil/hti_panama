import React, { useId, useState } from 'react';
import type { BrandId } from '../data/forensicData';

export const HtiLogo: React.FC<{ className?: string }> = ({ className = '' }) => (
  <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
    <svg
      width="28"
      height="28"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M16 2.5L28 9.4V22.6L16 29.5L4 22.6V9.4L16 2.5Z"
        stroke="currentColor"
        strokeOpacity="0.32"
        strokeWidth="1.25"
        className="text-[var(--ink-primary)]"
      />
      <path
        d="M16 6.8L24.2 11.5V20.5L16 25.2L7.8 20.5V11.5L16 6.8Z"
        stroke="var(--accent-emerald)"
        strokeWidth="1.35"
        strokeOpacity="0.92"
      />
      <path
        d="M11.5 16H20.5M16 11.5V20.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
        className="text-[var(--ink-primary)]"
      />
      <rect x="14.2" y="14.2" width="3.6" height="3.6" fill="var(--accent-emerald)" />
    </svg>
    <span className="text-[17px] sm:text-[17.5px] font-semibold tracking-[-0.02em] text-[var(--ink-primary)]">
      HTI<span className="hidden sm:inline font-normal text-[var(--ink-muted)]"> Panamá</span>
    </span>
  </span>
);

/**
 * Emblemas compactos (icon-only) usados donde se requiere formato cuadrado.
 */
export const PartnerEmblem: React.FC<{ brandId: BrandId; className?: string }> = ({
  brandId,
  className = 'w-7 h-7',
}) => {
  switch (brandId) {
    case 'cellebrite':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="13.5" cy="9.2" r="1.45" fill="currentColor" />
          <circle cx="19.6" cy="11.7" r="1.25" fill="currentColor" />
          <circle cx="22.1" cy="17.8" r="1.4" fill="currentColor" />
          <circle cx="19.6" cy="23.9" r="1.7" fill="currentColor" />
          <circle cx="13.5" cy="26.4" r="2.25" fill="currentColor" />
          <circle cx="7.4" cy="23.9" r="2.4" fill="currentColor" />
          <circle cx="4.9" cy="17.8" r="2.15" fill="currentColor" />
          <circle cx="7.4" cy="11.7" r="1.8" fill="currentColor" />
          <path
            d="M25.6 3.5 Q26.15 7.45 30.1 8.0 Q26.15 8.55 25.6 12.5 Q25.05 8.55 21.1 8.0 Q25.05 7.45 25.6 3.5 Z"
            fill="#E04A1A"
          />
        </svg>
      );
    case 'regula':
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          className={`${className} text-[#8E4CF0] dark:text-[#B382FF]`}
          aria-hidden="true"
        >
          <path
            d="M7.5 16.5 V12.5 A6.2 6.2 0 0 1 19.9 12.5 A6.2 6.2 0 0 1 13.7 18.7 H12"
            stroke="currentColor"
            strokeWidth="4.2"
            strokeLinecap="butt"
          />
          <path d="M12 16.5 V28" stroke="currentColor" strokeWidth="4.2" strokeLinecap="butt" />
          <polygon points="14.2,18.2 19.2,17.6 26.8,28 21.4,28" fill="currentColor" />
        </svg>
      );
    case 'digital-intelligence':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M11.6 30.2 L6.5 18.6 C10.8 11.4 18.5 7.4 23.2 8.2 C25.2 8.6 25.7 11.2 24.4 14.8 C22.5 20.1 17.6 25.6 11.6 30.2 Z M12.0 26.2 C9.6 20.8 11.8 15.6 16.5 12.6 C18.8 11.2 20.9 11.8 20.4 14.2 C19.7 17.8 16.6 22.4 12.0 26.2 Z"
            className="fill-[#0071A4] dark:fill-[#1FA2DA]"
          />
          <ellipse
            cx="16.8"
            cy="5.1"
            rx="3.4"
            ry="1.55"
            transform="rotate(-44 16.8 5.1)"
            className="fill-[#B31B25] dark:fill-[#E64852]"
          />
        </svg>
      );
    case 'neurotechnology':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <ellipse
            cx="16"
            cy="16"
            rx="13.5"
            ry="8.2"
            transform="rotate(-38 16 16)"
            className="fill-[#377D68] dark:fill-[#49AD90]"
          />
          <circle cx="15.5" cy="9.8" r="2.7" className="fill-white dark:fill-[#EEF4F1]" />
          <path
            d="M11 11.5 C12.5 14 14.5 15 16 15 C17.5 15 19.5 14 21 11.5"
            className="stroke-white dark:stroke-[#EEF4F1]"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M16 15 V20 M11.5 24 C12.8 20.5 14.5 19.5 16 19.5 C17.5 19.5 19.2 20.5 20.5 24"
            className="stroke-white dark:stroke-[#EEF4F1]"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <circle cx="16.2" cy="11.4" r="1.8" className="fill-[#181B1C] dark:fill-[#0A0F0D]" />
          <path
            d="M11.6 12.2 C13 14.8 14.8 15.6 16 15.6 C17.2 15.6 19 14.8 20.4 12.2 M16 15.6 V20 M12.2 24 C13.2 21 14.6 20 16 20 C17.4 20 18.8 21 19.8 24"
            className="stroke-[#181B1C] dark:stroke-[#0A0F0D]"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'faro':
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          className={`${className} text-[#0A3C5C] dark:text-[#55B0E6]`}
          aria-hidden="true"
        >
          {/* Heavy geometric laser-sliced A emblem */}
          <path
            d="M11.6 5.5 H20.4 L23.6 14.5 H17.8 L16 10.2 L14.2 14.5 H8.4 Z"
            fill="currentColor"
          />
          <polygon points="7.5,17.2 14.5,17.2 11.4,26.5 4.2,26.5" fill="currentColor" />
          <polygon points="17.5,17.2 24.5,17.2 27.8,26.5 20.6,26.5" fill="currentColor" />
        </svg>
      );
    case 'searchlight-cyber':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <polygon points="3,26.5 17.5,26.5 26.5,13" className="fill-[#E03A10] dark:fill-[#F24B22]" />
          <circle cx="27.2" cy="8.2" r="3" className="fill-[#E03A10] dark:fill-[#F24B22]" />
        </svg>
      );
  }
};

/**
 * Logotipo oficial de Neurotechnology con IDs únicos (useId) para evitar colisiones
 * cuando coexisten la tarjeta y el modal en el DOM.
 */
const NeurotechnologyLogo: React.FC<{ className?: string }> = ({ className = '' }) => {
  const uid = useId().replace(/:/g, '');
  const stripePatternId = `nt-stripes-${uid}`;
  const ovalMaskId = `nt-mask-${uid}`;

  return (
    <svg
      viewBox="0 0 308 78"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Logotipo oficial de Neurotechnology"
      className={className}
    >
      <defs>
        <pattern
          id={stripePatternId}
          width="8"
          height="3.9"
          patternUnits="userSpaceOnUse"
        >
          <rect width="8" height="2.45" className="fill-[#377D68] dark:fill-[#49AD90]" />
        </pattern>
        <mask id={ovalMaskId}>
          <ellipse
            cx="47"
            cy="39"
            rx="44.5"
            ry="25"
            transform="rotate(-38 47 39)"
            fill="white"
          />
        </mask>
      </defs>

      {/* Tilted teal-green horizontally-striped oval */}
      <rect
        x="0"
        y="0"
        width="98"
        height="78"
        fill={`url(#${stripePatternId})`}
        mask={`url(#${ovalMaskId})`}
      />

      {/* Stylized figure white backing silhouette */}
      <circle cx="44.5" cy="25.8" r="6.4" className="fill-white dark:fill-[#EEF4F1]" />
      <path
        d="M31.0 27.5 H38.8 C39.5 32.5 41.8 35.0 44.5 35.0 C47.2 35.0 49.5 32.5 50.2 27.5 H58.0 C56.8 36.2 52.8 40.5 48.2 41.8 L47.8 49.0 C53.5 50.2 58.2 55.2 60.2 64.5 H51.5 C50.0 58.8 47.4 56.2 44.5 56.2 C41.6 56.2 39.0 58.8 37.5 64.5 H28.8 C30.8 55.2 35.5 50.2 41.2 49.0 L40.8 41.8 C36.2 40.5 32.2 36.2 31.0 27.5 Z"
        className="fill-white dark:fill-[#EEF4F1]"
      />

      {/* Stylized dark inner figure slightly offset down-right */}
      <ellipse cx="45.8" cy="31.8" rx="4.5" ry="3.9" transform="rotate(-12 45.8 31.8)" className="fill-[#181B1C] dark:fill-[#0A0F0D]" />
      <path
        d="M34.2 31.0 C36.8 36.2 40.6 39.0 44.8 39.0 C49.0 39.0 52.8 36.2 55.4 31.0"
        className="stroke-[#181B1C] dark:stroke-[#0A0F0D]"
        strokeWidth="3.1"
        strokeLinecap="round"
      />
      <path
        d="M44.6 39.2 C44.2 44.0 44.8 47.5 45.4 51.0"
        className="stroke-[#181B1C] dark:stroke-[#0A0F0D]"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M33.2 64.2 C35.5 55.2 39.6 51.2 45.4 51.2 C51.2 51.2 55.6 55.2 58.4 64.8"
        className="stroke-[#181B1C] dark:stroke-[#0A0F0D]"
        strokeWidth="3.5"
        strokeLinecap="round"
      />

      {/* Condensed italic embossed NEUROtechnology wordmark */}
      <text
        transform="translate(77 59) skewX(-9) scale(0.58 1.24)"
        fontFamily="'DM Sans', 'Outfit', Arial, sans-serif"
        fontSize="41"
        fontWeight="700"
        letterSpacing="-0.02em"
      >
        <tspan
          className="fill-[#C9CDD0] stroke-[#181B1C] dark:fill-[#DCE2DF] dark:stroke-[#090D0B]"
          strokeWidth="2.1"
          paintOrder="stroke fill"
        >
          NEURO
        </tspan>
        <tspan dx="6" className="fill-[#181B1C] dark:fill-[#F2F6F4]">
          technology
        </tspan>
      </text>
    </svg>
  );
};

/**
 * Logotipos corporativos horizontales de alta precisión para los 6 fabricantes.
 * Se adaptan automáticamente a tema claro y oscuro mediante currentColor y tokens semánticos.
 */
export const PartnerLogo: React.FC<{ brandId: BrandId; className?: string }> = ({
  brandId,
  className = 'h-8 w-auto max-w-full',
}) => {
  switch (brandId) {
    case 'cellebrite':
      return (
        <svg
          viewBox="0 0 212 42"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Logotipo oficial de Cellebrite"
          className={className}
        >
          {/* Original Cellebrite 8-dot circular ring progressing in weight */}
          <circle cx="16.5" cy="12.2" r="1.85" fill="currentColor" />
          <circle cx="24.0" cy="15.3" r="1.55" fill="currentColor" />
          <circle cx="27.1" cy="22.8" r="1.75" fill="currentColor" />
          <circle cx="24.0" cy="30.3" r="2.15" fill="currentColor" />
          <circle cx="16.5" cy="33.4" r="2.8" fill="currentColor" />
          <circle cx="9.0" cy="30.3" r="3.0" fill="currentColor" />
          <circle cx="5.9" cy="22.8" r="2.7" fill="currentColor" />
          <circle cx="9.0" cy="15.3" r="2.25" fill="currentColor" />
          {/* Authentic 4-pointed orange spark star */}
          <path
            d="M32.4 4.4 Q33.15 9.25 38.0 10.0 Q33.15 10.75 32.4 15.6 Q31.65 10.75 26.8 10.0 Q31.65 9.25 32.4 4.4 Z"
            fill="#E04A1A"
          />
          <text
            x="45"
            y="32"
            fill="currentColor"
            fontFamily="'DM Sans', var(--font-sans), sans-serif"
            fontSize="29.5"
            fontWeight="700"
            letterSpacing="-0.025em"
          >
            Cellebrite
          </text>
        </svg>
      );

    case 'regula':
      return (
        <svg
          viewBox="0 0 168 54"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Logotipo oficial de Regula"
          className={`${className} text-[#8E4CF0] dark:text-[#B382FF]`}
        >
          {/* R — iconic stencil-stepped geometric upper loop */}
          <path
            d="M 5.5 22.5 L 5.5 16.75 A 8.75 8.75 0 0 1 23.0 16.75 A 8.75 8.75 0 0 1 14.25 25.5 L 11.5 25.5"
            stroke="currentColor"
            strokeWidth="6"
            strokeLinecap="butt"
          />
          <path d="M 11.5 22.5 L 11.5 40.0" stroke="currentColor" strokeWidth="6" strokeLinecap="butt" />
          <polygon points="14.2,25.5 21.4,24.5 31.5,40.0 24.1,40.0" fill="currentColor" />

          {/* e */}
          <path
            d="M 59.0 27.5 A 9.5 9.5 0 1 0 56.6 33.8"
            stroke="currentColor"
            strokeWidth="6"
            strokeLinecap="butt"
          />
          <path d="M 40.0 27.5 L 61.8 27.5" stroke="currentColor" strokeWidth="6" strokeLinecap="butt" />

          {/* g */}
          <circle cx="79.0" cy="27.5" r="9.5" stroke="currentColor" strokeWidth="6" />
          <path
            d="M 88.5 15.0 L 88.5 40.0 A 9.5 9.5 0 0 1 69.5 40.0"
            stroke="currentColor"
            strokeWidth="6"
            strokeLinecap="butt"
          />

          {/* u */}
          <path
            d="M 99.5 15.0 L 99.5 27.5 A 9.5 9.5 0 0 0 118.5 27.5"
            stroke="currentColor"
            strokeWidth="6"
            strokeLinecap="butt"
          />
          <path d="M 118.5 15.0 L 118.5 40.0" stroke="currentColor" strokeWidth="6" strokeLinecap="butt" />

          {/* l */}
          <path d="M 131.0 5.0 L 131.0 40.0" stroke="currentColor" strokeWidth="6" strokeLinecap="butt" />

          {/* a */}
          <circle cx="152.0" cy="27.5" r="9.5" stroke="currentColor" strokeWidth="6" />
          <path d="M 161.5 15.0 L 161.5 40.0" stroke="currentColor" strokeWidth="6" strokeLinecap="butt" />
        </svg>
      );

    case 'digital-intelligence':
      return (
        <svg
          viewBox="0 0 268 52"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Logotipo oficial de Digital Intelligence"
          className={className}
        >
          {/* Left wordmark */}
          <text
            x="79"
            y="34.5"
            textAnchor="end"
            fill="currentColor"
            fontFamily="'DM Sans', var(--font-sans), sans-serif"
            fontSize="26"
            fontWeight="500"
            letterSpacing="-0.02em"
          >
            Digital
          </text>

          {/* Center hollow blue swoop mark (transparent cutout via evenodd) */}
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M 92.2 49.0 L 84.5 30.2 C 91.2 19.2 103.0 13.0 109.2 13.8 C 112.0 14.2 112.8 18.0 111.0 23.8 C 108.2 32.0 100.8 41.2 92.2 49.0 Z M 92.6 43.2 C 89.2 34.8 92.5 26.8 99.6 22.0 C 102.8 19.8 105.8 20.6 105.1 24.4 C 104.0 30.0 99.6 36.8 92.6 43.2 Z"
            className="fill-[#0071A4] dark:fill-[#1FA2DA]"
          />

          {/* Tilted crimson red accent oval */}
          <ellipse
            cx="99.8"
            cy="8.6"
            rx="5.1"
            ry="2.3"
            transform="rotate(-44 99.8 8.6)"
            className="fill-[#B31B25] dark:fill-[#E64852]"
          />

          {/* Right wordmark */}
          <text
            x="115"
            y="34.5"
            fill="currentColor"
            fontFamily="'DM Sans', var(--font-sans), sans-serif"
            fontSize="26"
            fontWeight="500"
            letterSpacing="-0.02em"
          >
            Intelligence
          </text>

          {/* Registered trademark symbol */}
          <text
            x="255"
            y="22.5"
            fill="currentColor"
            fillOpacity="0.72"
            fontFamily="'DM Sans', var(--font-sans), sans-serif"
            fontSize="8.5"
            fontWeight="600"
          >
            ®
          </text>
        </svg>
      );

    case 'neurotechnology':
      return <NeurotechnologyLogo className={className} />;

    case 'faro':
      return (
        <svg
          viewBox="0 0 226 66"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Logotipo oficial de FARO"
          className={`${className} text-[#0A3C5C] dark:text-[#55B0E6]`}
        >
          {/* F */}
          <path
            d="M 6 8 H 50 V 22 H 23 V 28.5 H 46.5 V 42.5 H 23 V 58 H 6 Z"
            fill="currentColor"
          />

          {/* A — sliced cleanly by transparent horizontal laser band (y=29.5..35.0) */}
          <path
            d="M 67 8 H 86 L 93.8 29.5 H 80.0 L 76.5 19.5 L 73.0 29.5 H 59.2 Z"
            fill="currentColor"
          />
          <polygon points="57.3,35.0 74.2,35.0 66.8,58.0 49.0,58.0" fill="currentColor" />
          <polygon points="78.8,35.0 95.7,35.0 104.0,58.0 86.2,58.0" fill="currentColor" />

          {/* R — sliced cleanly by the same transparent horizontal laser band */}
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M 109 29.5 V 8 H 134 C 147 8 153 14.5 153 23.0 C 153 25.5 152.5 27.8 151.6 29.5 H 109 Z M 125.5 29.5 H 135.8 C 136.6 28.4 137.0 26.8 137.0 25.0 C 137.0 21.8 135.2 19.8 131.5 19.8 H 125.5 Z"
            fill="currentColor"
          />
          <rect x="109" y="35.0" width="16.5" height="23.0" fill="currentColor" />
          <polygon points="128.0,35.0 148.2,35.0 157.5,58.0 139.0,58.0" fill="currentColor" />

          {/* O */}
          <circle
            cx="186"
            cy="33"
            r="17.25"
            stroke="currentColor"
            strokeWidth="16.5"
          />

          {/* Registered trademark symbol */}
          <text
            x="213.5"
            y="57.5"
            fill="currentColor"
            fontFamily="'DM Sans', var(--font-sans), sans-serif"
            fontSize="10.5"
            fontWeight="600"
          >
            ®
          </text>
        </svg>
      );

    case 'searchlight-cyber':
      return (
        <svg
          viewBox="0 0 218 82"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Logotipo oficial de Searchlight Cyber"
          className={className}
        >
          {/* Top condensed bold uppercase wordmark */}
          <text
            transform="translate(4 36) scale(0.66 1.18)"
            fill="currentColor"
            fontFamily="'DM Sans', 'Outfit', Arial, sans-serif"
            fontSize="37"
            fontWeight="700"
            letterSpacing="0.01em"
          >
            SEARCHLIGHT
          </text>

          {/* Bottom condensed bold uppercase wordmark */}
          <text
            transform="translate(4 74) scale(0.66 1.18)"
            fill="currentColor"
            fontFamily="'DM Sans', 'Outfit', Arial, sans-serif"
            fontSize="37"
            fontWeight="700"
            letterSpacing="0.015em"
          >
            CYBER
          </text>

          {/* Signature vermilion dot */}
          <circle
            cx="202"
            cy="30"
            r="5.6"
            className="fill-[#E03A10] dark:fill-[#F24B22]"
          />

          {/* Signature triangular searchlight beam wedge aligned to CYBER baseline */}
          <polygon
            points="96,74 162,74 195,41"
            className="fill-[#E03A10] dark:fill-[#F24B22]"
          />
        </svg>
      );
  }
};

/**
 * Contenedor uniforme para logotipos de fabricantes en tarjetas y modales.
 * Acepta opcionalmente `logoSrc` para reemplazar con archivo oficial PNG/SVG sin alterar el layout
 * y aplica filtro automático de contraste en modo oscuro cuando se usa una imagen externa.
 */
export const PartnerLogoSlot: React.FC<{
  brandId: BrandId;
  brandName: string;
  logoSrc?: string;
  size?: 'card' | 'modal';
  className?: string;
}> = ({ brandId, brandName, logoSrc, size = 'card', className = '' }) => {
  const [imgFailed, setImgFailed] = useState(false);

  const sizeClasses =
    size === 'modal'
      ? 'h-14 px-4 rounded-xl'
      : 'h-16 w-full px-5 rounded-xl';

  const svgClasses =
    size === 'modal'
      ? 'h-8 w-auto max-w-[230px]'
      : 'h-9 w-auto max-w-[235px]';

  return (
    <div
      className={`inline-flex items-center justify-start max-w-full bg-[var(--bg-inset)] border border-[var(--border-subtle)] text-[var(--ink-primary)] transition-colors duration-200 overflow-hidden ${sizeClasses} ${className}`}
    >
      {logoSrc && !imgFailed ? (
        <img
          src={logoSrc}
          alt={`Logotipo oficial de ${brandName}`}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-8 sm:h-9 w-auto max-w-[220px] object-contain dark:brightness-0 dark:invert transition-all"
        />
      ) : (
        <PartnerLogo brandId={brandId} className={svgClasses} />
      )}
    </div>
  );
};

export const Iso9001Seal: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    className={`inline-flex items-center gap-4 border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-5 py-4 rounded-xl ${className}`}
  >
    <svg
      width="52"
      height="52"
      viewBox="0 0 56 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Certificación ISO 9001:2015"
      className="shrink-0"
    >
      <circle cx="28" cy="28" r="25.5" stroke="var(--accent-emerald)" strokeWidth="1.4" strokeOpacity="0.78" />
      <circle cx="28" cy="28" r="20.5" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="3 2.5" className="text-[var(--ink-primary)]" />
      <path d="M18 28.5L24.5 35L38 21.5" stroke="var(--accent-emerald)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="28" cy="28" r="14" stroke="var(--accent-cyan)" strokeWidth="0.75" strokeOpacity="0.4" />
    </svg>
    <div className="text-left leading-tight">
      <div className="font-mono text-[11px] tracking-[0.06em] text-[var(--accent-emerald)]">
        ISO 9001:2015
      </div>
      <div className="mt-1 text-[14.5px] font-semibold text-[var(--ink-primary)]">
        Gestión de Calidad Certificada
      </div>
      <div className="mt-0.5 text-[12.5px] text-[var(--ink-muted)]">
        Procesos auditables y soporte institucional
      </div>
    </div>
  </div>
);
