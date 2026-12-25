/**
 * Registro centralizado y tipado de rutas estáticas para los activos visuales de Regula.
 *
 * Coloca los archivos reales dentro de `public/regula/` con estos nombres exactos.
 * Vite sirve `public/` desde la raíz (`/`), por lo que cada ruta apunta a `/regula/...`.
 * Si un archivo aún no existe o falla su carga, `ProductVisualSlot` aplica automáticamente
 * respaldo al esquema técnico vectorial (SVG) y conserva el toggle "Esquema / Foto".
 */

/** Fotografías individuales en alta resolución para el slider de Dispositivos Magneto-ópticos (`RG-MOI`) */
export const REGULA_MOI_SLIDER_PATHS = {
  escanerMesa: '/assets/aistudio/image_b587acad.png',
  estacionArmas: '/assets/aistudio/image_cd7a65cc.png',
  regula7512m: '/assets/aistudio/image_7b0e69c2.png',
  maletinCampo: '/assets/aistudio/image_03cebfd3.png',
  detectorBilletes: '/assets/aistudio/image_bc3b13ce.png',
  analizadorLab: '/assets/aistudio/image_a2488ed4.png',
} as const;

/** Fotografías individuales en alta resolución para el carrusel de Examen de VIN y Armas (`RG-VIN`) */
export const REGULA_VIN_GALLERY_PATHS = {
  vinVerifier: '/assets/aistudio/image_4cdaf532.png',
  eddyMagnetograph: '/assets/aistudio/image_4d6f5cd1.png',
  firearmsWorkstation: '/assets/aistudio/image_22950972.png',
} as const;

/** Fotografías individuales en alta resolución para el carrusel de Microscopios y Lupas (`RG-MIC`) */
export const REGULA_MIC_GALLERY_PATHS = {
  lupaForense: '/assets/aistudio/image_c186a541.png',
  lupaDactiloscopica: '/assets/aistudio/image_72dff4a0.png',
  visorLaser: '/assets/aistudio/image_193f9421.png',
  microscopioBinocular: '/assets/aistudio/image_23638d45.png',
  microscopioTrinocular: '/assets/aistudio/image_fedee5be.png',
  regula5006: '/assets/aistudio/image_c6b9dabc.png',
} as const;

export const REGULA_MEDIA_PATHS = {
  /** Software de verificación de identidad digital — muestra oficial asignada (fondo claro tipo estudio) */
  'RG-IDV': '/assets/aistudio/image_6d62c17a.png',
  /** Lectores de Documentos — foto oficial asignada (object-contain sobre fondo claro tipo estudio) */
  'RG-DOC': '/assets/aistudio/image_c0e42b6e.png',
  /** Dispositivos Magneto-ópticos — slider individual de 6 equipos (inicia en MagReader) */
  'RG-MOI': REGULA_MOI_SLIDER_PATHS.escanerMesa,
  /** Sistema de Referencia de Información (SRI) — captura oficial asignada */
  'RG-SRI': '/assets/aistudio/image_ad45e427.png',
  /** Comparadores Espectrales de Video — foto oficial asignada (fondo claro tipo estudio) */
  'RG-VSC': '/assets/aistudio/image_04331538.png',
  /** Examen de VIN y Armas — carrusel individual de 3 equipos (inicia en Verificador de VIN) */
  'RG-VIN': REGULA_VIN_GALLERY_PATHS.vinVerifier,
  /** Microscopios y Lupas — carrusel individual de instrumental óptico */
  'RG-MIC': REGULA_MIC_GALLERY_PATHS.lupaForense,
  /** Mobile Workstation Regula 7310 — foto oficial asignada (fondo claro tipo estudio) */
  'RG-7310': '/assets/aistudio/image_56ae9ffe.png',
  /** Forensic Light Kit Regula 3116 — foto oficial asignada (fondo oscuro UV) */
  'RG-3116': '/assets/aistudio/image_ced1efb7.png',
} as const;

export type RegulaProductCode = keyof typeof REGULA_MEDIA_PATHS;
