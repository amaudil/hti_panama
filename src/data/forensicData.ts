import {
  REGULA_MEDIA_PATHS,
  REGULA_MIC_GALLERY_PATHS,
  REGULA_MOI_SLIDER_PATHS,
  REGULA_VIN_GALLERY_PATHS,
} from './regulaMedia';

export type BrandId =
  | 'cellebrite'
  | 'regula'
  | 'digital-intelligence'
  | 'neurotechnology'
  | 'faro'
  | 'searchlight-cyber';

export type BrandFilterCategory =
  | 'todas'
  | 'movil-lab'
  | 'identidad-biometria'
  | 'inteligencia'
  | 'escaneo-3d';

export type PlatformTag =
  | 'iOS'
  | 'Android'
  | 'Windows'
  | 'macOS'
  | 'Linux'
  | 'Cloud / Web'
  | 'On-Premise'
  | 'Hardware';

export interface BrandProductMediaItem {
  id: string;
  label: string;
  /** Etiqueta compacta para botones de selector dentro del marco 16:10 */
  shortLabel?: string;
  /** Ruta a fotografía o render oficial del equipo */
  mediaSrc?: string;
  imageUrl?: string;
  imageAlt?: string;
  mediaFit?: 'cover' | 'contain';
  /** Permite conservar un fondo claro tipo estudio, grafito (#454545) u oscuro tecnológico (#0b1116) en ambos temas */
  mediaTone?: 'light' | 'charcoal' | 'dark' | 'auto';
}

export interface BrandSubEquipment {
  id: string;
  index: number;
  code: string;
  name: string;
  shortLabel: string;
  summary: string;
  /** Ruta opcional a fotografía individual en alta resolución para mostrar dentro del slider */
  mediaSrc?: string;
  imageAlt?: string;
  mediaFit?: 'cover' | 'contain';
  /** Ajustes opcionales de encuadre/centrado visual para fotografías con márgenes asimétricos */
  mediaClassName?: string;
  /** Coordenadas 0-indexed en un mosaico 2x3 para resaltado interactivo opcional */
  mosaicCell?: { col: 0 | 1; row: 0 | 1 | 2 };
}

export interface BrandProduct {
  code: string;
  name: string;
  type: string;
  /** Alcance operativo usado para agrupar y filtrar módulos dentro del portafolio */
  scope?: string;
  summary: string;
  deployment: string;
  /** Plataformas o entornos compatibles representados con insignias compactas */
  platforms?: PlatformTag[];
  /** Campos opcionales para fotografía/render real (fallback automático al esquema SVG) */
  imageSrc?: string;
  mediaSrc?: string;
  imageUrl?: string;
  imageAlt?: string;
  mediaFit?: 'cover' | 'contain';
  mediaTone?: 'light' | 'charcoal' | 'dark' | 'auto';
  /** Slots de fotografía/render para sub-equipos dentro de un mismo módulo */
  mediaGallery?: BrandProductMediaItem[];
  /** Sub-equipos clicables asociados a un mosaico o familia de hardware */
  subEquipment?: BrandSubEquipment[];
  /** Lista opcional de sub-ítems o componentes clave del módulo */
  details?: string[];
  /** Si es true, los sub-ítems se muestran al expandir "Ver ficha" */
  detailsCollapsible?: boolean;
}

export interface PartnerBrand {
  id: BrandId;
  name: string;
  divisionCode: string;
  categoryLabel: string;
  filterGroup: Exclude<BrandFilterCategory, 'todas'>;
  shortDescription: string;
  fullDescription: string;
  standards: string[];
  industries: string[];
  highlights: string[];
  products: BrandProduct[];
  /** Ruta opcional a logotipo PNG/SVG oficial local (si no existe, renderiza el logotipo vectorial integrado) */
  logoSrc?: string;
}

export type UseCaseCategory =
  | 'kyc'
  | 'antifraude'
  | 'ransomware'
  | 'forense-movil';

export interface UseCaseItem {
  id: string;
  code: string;
  category: UseCaseCategory;
  categoryLabel: string;
  title: string;
  description: string;
  outcome: string;
  standard: string;
  relatedBrandId: BrandId;
  relatedBrandName: string;
}

export type IndustryCategory =
  | 'gobierno'
  | 'banca'
  | 'laboratorios'
  | 'seguridad';

export interface IndustryItem {
  id: string;
  code: string;
  category: IndustryCategory;
  categoryLabel: string;
  title: string;
  description: string;
  mandate: string;
  compliance: string;
  recommendedBrandIds: BrandId[];
  recommendedLabel: string;
}

export const PARTNER_BRANDS: PartnerBrand[] = [
  {
    id: 'cellebrite',
    name: 'Cellebrite',
    divisionCode: 'HTI-DF-01',
    categoryLabel: 'Forense Móvil y Extracción',
    filterGroup: 'movil-lab',
    shortDescription:
      'Adquisición física, desbloqueo avanzado y correlación de evidencia en dispositivos móviles, nube y computadores.',
    fullDescription:
      'Tu mejor opción para resolver y cerrar casos de una forma más rápida que antes. Cellebrite ofrece tecnología y servicios líderes en la industria para preservar, decodificar, correlacionar y auditar evidencia digital con trazabilidad de extremo a extremo.',
    standards: ['ISO/IEC 27037', 'SHA-256', 'Admisibilidad Judicial'],
    industries: ['Laboratorios Forenses', 'Gobierno', 'Seguridad Corporativa'],
    highlights: [
      'Adquisición avanzada en dispositivos iOS, Android, Windows, macOS y nube',
      'Correlación de casos, búsqueda inteligente y rastreo de criptomonedas',
      'Supervisión centralizada de flotas forenses y recolección remota segura',
    ],
    products: [
      {
        code: 'CB-INS',
        name: 'Inseyets',
        type: 'Extracción Unificada',
        scope: 'Adquisición',
        summary:
          'Inseyets es una solución de investigación forense digital integral especialmente diseñada que funciona con la extracción avanzada de Premium combinada con la próxima generación de UFED.',
        deployment: 'Estación física / Campo',
        platforms: ['iOS', 'Android', 'Hardware'],
        mediaSrc: '/assets/aistudio/image_c53278c1.png',
        mediaFit: 'cover',
        mediaTone: 'dark',
        imageAlt:
          'Cellebrite Inseyets — solución integral de investigación forense digital y extracción avanzada',
      },
      {
        code: 'CB-PA',
        name: 'Physical Analyzer',
        type: 'Decodificación Forense',
        scope: 'Análisis',
        summary:
          'Descubra inteligencia aprovechable de la más amplia gama de dispositivos digitales, aplicaciones, devoluciones de información por orden judicial de empresas de tecnología y nube, para trabajar de forma más inteligente y rápida.',
        deployment: 'Laboratorio Windows',
        platforms: ['Windows', 'iOS', 'Android', 'Cloud / Web'],
        mediaSrc: '/assets/aistudio/image_b6300699.png',
        mediaFit: 'contain',
        mediaTone: 'light',
        imageAlt:
          'Cellebrite Physical Analyzer — interfaz de clasificación y análisis forense en portátil',
      },
      {
        code: 'CB-DC',
        name: 'Digital Collector',
        type: 'Imágenes Forenses',
        scope: 'Adquisición',
        summary:
          'Una eficaz solución de software de imágenes forenses para realizar clasificación, adquisición de datos en vivo y recopilación dirigida de datos, para computadoras Windows y Mac.',
        deployment: 'Campo / Portátil',
        platforms: ['Windows', 'macOS'],
        mediaSrc: '/assets/aistudio/image_2d19d450.png',
        mediaFit: 'contain',
        mediaTone: 'light',
        imageAlt:
          'Cellebrite Digital Collector — interfaz de búsqueda y colección forense en estación de escritorio',
      },
      {
        code: 'CB-PF',
        name: 'Pathfinder',
        type: 'Análisis de Vínculos',
        scope: 'Análisis',
        summary:
          'Cellebrite Pathfinder permite a los investigadores, analistas y fiscales colaborar utilizando una solución integral y escalable para sacar a la luz pistas relevantes y descubrir conexiones que podrían pasarse por alto.',
        deployment: 'On-premise / Colaborativo',
        platforms: ['On-Premise', 'Cloud / Web'],
        mediaSrc: '/assets/aistudio/image_08e1cbb9.png',
        mediaFit: 'cover',
        mediaTone: 'dark',
        imageAlt:
          'Cellebrite Pathfinder — analista explorando conexiones y grafos de vínculos entre entidades',
      },
      {
        code: 'CB-ISP',
        name: 'Inspector',
        type: 'Forense de Computadores',
        scope: 'Análisis',
        summary:
          'Con capacidades avanzadas de búsqueda y filtrado, y categorización de medios con inteligencia artificial incorporada, los investigadores encuentran fácilmente el historial de Internet, descargas, ubicaciones, búsquedas recientes y más.',
        deployment: 'Estación de laboratorio',
        platforms: ['Windows', 'macOS'],
        mediaSrc: '/assets/aistudio/image_e1a8e612.png',
        mediaFit: 'contain',
        mediaTone: 'light',
        imageAlt:
          'Cellebrite Inspector — interfaz de análisis de línea de tiempo, mensajería y vista hexadecimal en escritorio',
      },
      {
        code: 'CB-CRP',
        name: 'Soluciones Criptográficas',
        type: 'Rastreo de Criptomonedas',
        scope: 'Investigación',
        summary:
          'Los investigadores deben conectar las transacciones de criptomonedas con entidades del mundo real para que puedan reconocer el delito, generar evidencia y, en última instancia, condenar a los delincuentes.',
        deployment: 'Análisis Blockchain / Laboratorio',
        platforms: ['Cloud / Web', 'On-Premise'],
        mediaSrc: '/assets/aistudio/image_08a84dc6.png',
        mediaFit: 'cover',
        mediaTone: 'dark',
        imageAlt:
          'Cellebrite Soluciones Criptográficas — trazabilidad de transacciones blockchain y criptomonedas',
      },
      {
        code: 'CB-BI',
        name: 'Búsqueda Inteligente',
        type: 'Inteligencia de Fuentes Abiertas',
        scope: 'Investigación',
        summary:
          'Utilice la búsqueda inteligente para filtrar el ruido de miles de millones de rastros digitales e identificar información y conexiones críticas. Obtenga una descripción detallada de la persona a partir de datos disponibles públicamente para fortalecer las órdenes de registro e impulsar sus investigaciones.',
        deployment: 'Plataforma OSINT / Servidor',
        platforms: ['Cloud / Web', 'On-Premise'],
        mediaSrc: '/assets/aistudio/image_77639cf4.png',
        mediaFit: 'contain',
        mediaTone: 'light',
        imageAlt:
          'Cellebrite Búsqueda Inteligente — resultados de correlación de personas y fuentes abiertas OSINT',
      },
      {
        code: 'CB-CMD',
        name: 'Cellebrite Commander',
        type: 'Gestión de Flota',
        scope: 'Gestión',
        summary:
          'Con evidencia digital vinculada a casi todas las investigaciones, las instituciones están ampliando sus capacidades de recolección de datos tanto en el laboratorio como en el campo. Esto significa que los gerentes necesitan una mejor manera de supervisar cómo se implementan y utilizan las herramientas de inteligencia digital.',
        deployment: 'Consola central / Red local',
        platforms: ['Windows', 'On-Premise'],
        mediaSrc: '/assets/aistudio/image_ff4ff677.png',
        mediaFit: 'contain',
        mediaTone: 'light',
        imageAlt:
          'Cellebrite Commander — panel centralizado de supervisión de licencias, equipos y alertas',
      },
      {
        code: 'CB-EPI',
        name: 'Endpoint Inspector',
        type: 'Recolección Remota',
        scope: 'Gestión',
        summary:
          'Recopilación y análisis remotos y selectivos seguros de datos de aplicaciones del lugar de trabajo iOS, Android, Mac, Windows y la nube a través de la red de una organización, para brindarle la información crítica que necesita.',
        deployment: 'Remoto / Red organizacional',
        platforms: ['iOS', 'Android', 'macOS', 'Windows', 'Cloud / Web'],
        mediaSrc: '/assets/aistudio/image_0fe1888b.png',
        mediaFit: 'cover',
        mediaTone: 'light',
        imageAlt:
          'Cellebrite Endpoint Inspector — diagrama de recolección remota segura en PC, Mac, móvil y nube',
      },
    ],
  },
  {
    id: 'regula',
    name: 'Regula',
    divisionCode: 'HTI-ID-02',
    categoryLabel: 'Verificación Documental',
    filterGroup: 'identidad-biometria',
    shortDescription:
      'Inspección óptica forense de pasaportes, cédulas y papel moneda mediante espectro UV, IR y coaxial.',
    fullDescription:
      'Empresa líder en diseño y fabricación de dispositivos especializados para autenticar documentos, billetes de banco y otros papeles de valor, así como verificar el número de identificación vehicular (VIN) y el número de armas. Reconocida a nivel mundial por expertos en criminalística, control migratorio y entidades financieras.',
    standards: ['ICAO 9303', 'ISO/IEC 19794', 'KYC / AML'],
    industries: ['Banca y Finanzas', 'Gobierno', 'Laboratorios Forenses'],
    highlights: [
      'Autenticación multiespectral de documentos, pasaportes, visas y papel moneda',
      'Método no destructivo (MOI) para verificación de VIN y numeración en armas de fuego',
      'SDK de verificación de identidad digital y base de datos global SRI actualizada',
    ],
    products: [
      {
        code: 'RG-IDV',
        name: 'Software de verificación de identidad digital',
        type: 'SDK / Onboarding Digital',
        scope: 'Software y Datos',
        summary:
          'SDK de verificación de identidad sencillo, rápido y sin fraudes que automatiza la lectura y autenticación remota independientemente del tipo de documento de identificación.',
        deployment: 'API On-premise / Nube privada',
        platforms: ['iOS', 'Android', 'Cloud / Web', 'On-Premise'],
        mediaSrc: REGULA_MEDIA_PATHS['RG-IDV'],
        mediaFit: 'contain',
        mediaTone: 'light',
        imageAlt:
          'Muestra de verificación digital de pasaporte y cédulas de identidad internacionales con lectura QR y MRZ en Regula',
      },
      {
        code: 'RG-DOC',
        name: 'Lectores de Documentos',
        type: 'Verificación Multiespectral',
        scope: 'Control Documental',
        summary:
          'Equipos especializados para verificación de identidad y viaje en control fronterizo (pasaportes, DNI, visados, permisos y licencias) mediante múltiples fuentes de luz.',
        deployment: 'Ventanilla / Frontera',
        platforms: ['Hardware', 'Windows'],
        mediaSrc: REGULA_MEDIA_PATHS['RG-DOC'],
        mediaFit: 'contain',
        mediaTone: 'light',
        imageAlt:
          'Lector multiespectral de documentos y pasaportes Regula para verificación fronteriza',
      },
      {
        code: 'RG-MOI',
        name: 'Dispositivos Magneto-ópticos',
        type: 'Inspección No Destructiva',
        scope: 'Criminalística y Campo',
        summary:
          'Equipos de visualización magneto-óptica diseñados para detectar alteraciones ocultas en superficies metálicas, tintas magnéticas y documentos de seguridad sin dañar la evidencia.',
        deployment: 'Laboratorio / Campo',
        platforms: ['Hardware', 'Windows'],
        mediaSrc: REGULA_MEDIA_PATHS['RG-MOI'],
        mediaFit: 'contain',
        mediaTone: 'light',
        imageAlt:
          'Galería de dispositivos magneto-ópticos Regula para inspección no destructiva',
        subEquipment: [
          {
            id: 'moi-escaner-mesa',
            index: 1,
            code: 'RG-MOI-01',
            name: 'Escáner de mesa / superficie (MagReader)',
            shortLabel: 'MagReader',
            summary:
              'Plataforma motorizada de escaneo magneto-óptico para mapear superficies planas, documentos de seguridad y láminas metálicas con precisión de laboratorio.',
            mediaSrc: REGULA_MOI_SLIDER_PATHS.escanerMesa,
            mediaFit: 'contain',
            imageAlt:
              'Escáner magneto-óptico de mesa Regula MagReader inspeccionando billete y documentos de seguridad',
          },
          {
            id: 'moi-estacion-armas',
            index: 2,
            code: 'RG-MOI-02',
            name: 'Estación de examen de armas',
            shortLabel: 'Estación de armas',
            summary:
              'Soporte multiposición de sujeción estable para inspeccionar numeraciones troqueladas y alteraciones mecánicas en armas de fuego sin dañar la evidencia.',
            mediaSrc: REGULA_MOI_SLIDER_PATHS.estacionArmas,
            mediaFit: 'contain',
            imageAlt:
              'Estación de examen de armas Regula con soporte multiposición para verificación de numeración',
          },
          {
            id: 'moi-7512m',
            index: 3,
            code: 'RG-MOI-03',
            name: 'Magnetógrafo portátil (Regula 7512M)',
            shortLabel: 'Regula 7512M',
            summary:
              'Unidad compacta inalámbrica para revelado rápido de marcas grabadas, borradas o sobregrabadas en chasis vehiculares y superficies ferromagnéticas.',
            mediaSrc: REGULA_MOI_SLIDER_PATHS.regula7512m,
            mediaFit: 'contain',
            imageAlt:
              'Magnetógrafo portátil Regula para revelado de números grabados y borrados en superficies metálicas',
          },
          {
            id: 'moi-maletin-campo',
            index: 4,
            code: 'RG-MOI-04',
            name: 'Maletín forense de campo',
            shortLabel: 'Maletín de campo',
            summary:
              'Estación móvil rugerizada con ordenador integrado para adquisición, archivo y análisis magneto-óptico de series VIN y metales directamente en escena.',
            mediaSrc: REGULA_MOI_SLIDER_PATHS.maletinCampo,
            mediaFit: 'contain',
            mediaClassName: 'translate-x-[11%]',
            imageAlt:
              'Maletín forense de campo Regula con ordenador integrado y ejemplos de revelado de series VIN alteradas',
          },
          {
            id: 'moi-detector-billetes',
            index: 5,
            code: 'RG-MOI-05',
            name: 'Detector / verificador de billetes',
            shortLabel: 'Detector de billetes',
            summary:
              'Módulo compacto de inspección de tintas magnéticas y elementos de seguridad ferromagnéticos para autenticación rápida de papel moneda y títulos de valor.',
            mediaSrc: REGULA_MOI_SLIDER_PATHS.detectorBilletes,
            mediaFit: 'contain',
            imageAlt:
              'Detector magneto-óptico de billetes Regula verificando tintas magnéticas en papel moneda',
          },
          {
            id: 'moi-analizador-lab',
            index: 6,
            code: 'RG-MOI-06',
            name: 'Analizador / comparador de laboratorio',
            shortLabel: 'Analizador de laboratorio',
            summary:
              'Equipo de sobremesa con platina de precisión y óptica multiespectral para peritajes avanzados de documentos, billetes y tintas de seguridad.',
            mediaSrc: REGULA_MOI_SLIDER_PATHS.analizadorLab,
            mediaFit: 'contain',
            imageAlt:
              'Analizador y comparador magneto-óptico de laboratorio Regula con platina de precisión',
          },
        ],
        details: [
          'Visualización de campos magnéticos en marcas grabadas y troqueladas',
          'Detección de borrado mecánico y sobregrabación en metales',
          'Inspección de tintas magnéticas en billetes y documentos de valor',
        ],
        detailsCollapsible: true,
      },
      {
        code: 'RG-SRI',
        name: 'Sistema de Referencia de Información (SRI)',
        type: 'Base de Datos Global',
        scope: 'Software y Datos',
        summary:
          'Base de datos global de referencia con imágenes de alta resolución, descripciones detalladas y medidas de seguridad de documentos oficiales y billetes de banco.',
        deployment: 'On-premise / Nube',
        platforms: ['Windows', 'Cloud / Web', 'On-Premise'],
        mediaSrc: REGULA_MEDIA_PATHS['RG-SRI'],
        mediaFit: 'contain',
        mediaTone: 'light',
        imageAlt:
          'Interfaz del Sistema de Referencia de Información Regula (SRI) mostrando elementos de seguridad y vistas UV/IR de un documento',
      },
      {
        code: 'RG-VSC',
        name: 'Comparadores Espectrales de Video',
        type: 'Laboratorio Documentoscópico',
        scope: 'Laboratorio Forense',
        summary:
          'Dispositivo avanzado para exámenes forenses complejos de documentos y tintas, equipado con dos sistemas ópticos independientes y platina móvil de precisión.',
        deployment: 'Laboratorio central',
        platforms: ['Hardware', 'Windows'],
        mediaSrc: REGULA_MEDIA_PATHS['RG-VSC'],
        mediaFit: 'contain',
        mediaTone: 'light',
        imageAlt: 'Comparador espectral de video Regula para laboratorio documentoscópico',
      },
      {
        code: 'RG-VIN',
        name: 'Examen de VIN y Armas',
        type: 'Criminalística Metalográfica',
        scope: 'Criminalística y Campo',
        summary:
          'Inspección mediante método no destructivo (MOI) para revelar e identificar alteraciones en números de identificación vehicular (VIN) y numeraciones de armas de fuego.',
        deployment: 'Laboratorio / Unidad criminalística',
        platforms: ['Hardware', 'Windows'],
        mediaSrc: REGULA_MEDIA_PATHS['RG-VIN'],
        mediaFit: 'contain',
        mediaTone: 'light',
        imageAlt: 'Galería de equipos Regula para examen no destructivo de VIN y armas de fuego',
        subEquipment: [
          {
            id: 'vin-verificador',
            index: 1,
            code: 'RG-VIN-01',
            name: 'Verificador de VIN',
            shortLabel: 'Verificador de VIN',
            summary:
              'Maletín forense con ordenador integrado y visualización magneto-óptica para inspeccionar y revelar alteraciones en números de identificación vehicular (VIN).',
            mediaSrc: REGULA_VIN_GALLERY_PATHS.vinVerifier,
            mediaFit: 'contain',
            mediaClassName: 'translate-x-[11%]',
            imageAlt:
              'Verificador de VIN Regula con ordenador integrado y ejemplos de revelado de series vehiculares',
          },
          {
            id: 'vin-magnetografo',
            index: 2,
            code: 'RG-VIN-02',
            name: 'Magnetógrafo de corrientes de Foucault',
            shortLabel: 'Magnetógrafo',
            summary:
              'Sistema de análisis metalográfico por corrientes de Foucault para detectar modificaciones estructurales y borrados mecánicos en superficies ferromagnéticas.',
            mediaSrc: REGULA_VIN_GALLERY_PATHS.eddyMagnetograph,
            mediaFit: 'contain',
            mediaClassName: 'scale-[1.16]',
            imageAlt:
              'Magnetógrafo de corrientes de Foucault Regula 7515-M para análisis metalográfico y revelado de marcas',
          },
          {
            id: 'vin-estacion-armas',
            index: 3,
            code: 'RG-VIN-03',
            name: 'Estación de trabajo para examen de armas de fuego',
            shortLabel: 'Estación de armas',
            summary:
              'Plataforma de sujeción multiposición para documentar y verificar numeraciones troqueladas en armas de fuego mediante inspección no destructiva.',
            mediaSrc: REGULA_VIN_GALLERY_PATHS.firearmsWorkstation,
            mediaFit: 'contain',
            imageAlt:
              'Estación de trabajo Regula para examen forense y verificación de numeración en armas de fuego',
          },
        ],
        details: [
          'Verificador de VIN',
          'Magnetógrafo de corrientes de Foucault',
          'Estación de trabajo para examen de armas de fuego',
        ],
      },
      {
        code: 'RG-MIC',
        name: 'Microscopios y Lupas',
        type: 'Instrumental Óptico Forense',
        scope: 'Laboratorio Forense',
        summary:
          'Instrumental óptico de precisión para examen detallado de microimpresión, fibras, relieves, grabados láser y marcas de seguridad en laboratorio y campo.',
        deployment: 'Laboratorio / Campo',
        platforms: ['Hardware'],
        mediaSrc: REGULA_MEDIA_PATHS['RG-MIC'],
        mediaFit: 'contain',
        mediaTone: 'light',
        imageAlt: 'Galería de microscopios y lupas ópticas de precisión Regula',
        subEquipment: [
          {
            id: 'mic-lupa-forense',
            index: 1,
            code: 'RG-MIC-01',
            name: 'Lupa forense iluminada',
            shortLabel: 'Lupa forense',
            summary:
              'Lupa portátil de alta precisión con iluminación integrada para verificación inmediata de microimpresión, relieves, hologramas y medidas de seguridad en documentos de viaje.',
            mediaSrc: REGULA_MIC_GALLERY_PATHS.lupaForense,
            mediaFit: 'contain',
            imageAlt:
              'Lupa forense Regula iluminada inspeccionando un pasaporte de muestra',
          },
          {
            id: 'mic-lupa-dactiloscopica',
            index: 2,
            code: 'RG-MIC-02',
            name: 'Lupa plegable dactiloscópica',
            shortLabel: 'Lupa dactiloscópica',
            summary:
              'Lupa óptica plegable de precisión con iluminación LED regulable para análisis de crestas papilares, huellas dactilares y trazos finos en peritaje forense.',
            mediaSrc: REGULA_MIC_GALLERY_PATHS.lupaDactiloscopica,
            mediaFit: 'contain',
            imageAlt:
              'Lupa plegable Regula con iluminación LED inspeccionando una ficha dactiloscópica',
          },
          {
            id: 'mic-visor-laser',
            index: 3,
            code: 'RG-MIC-03',
            name: 'Visor óptico láser / anti-Stokes',
            shortLabel: 'Visor láser',
            summary:
              'Dispositivo portátil de verificación óptica con iluminación láser para detectar marcas de seguridad especiales y luminiscencia anti-Stokes en billetes y documentos.',
            mediaSrc: REGULA_MIC_GALLERY_PATHS.visorLaser,
            mediaFit: 'contain',
            imageAlt:
              'Visor óptico portátil Regula con módulo láser verificando medidas de seguridad en papel moneda',
          },
          {
            id: 'mic-microscopio-binocular',
            index: 4,
            code: 'RG-MIC-04',
            name: 'Microscopio estereoscópico de laboratorio',
            shortLabel: 'Microscopio binocular',
            summary:
              'Microscopio binocular de laboratorio con platina motorizada y módulo láser para análisis detallado de microimpresión, tintas, fibras y relieves de seguridad.',
            mediaSrc: REGULA_MIC_GALLERY_PATHS.microscopioBinocular,
            mediaFit: 'contain',
            imageAlt:
              'Microscopio estereoscópico binocular de laboratorio Regula inspeccionando papel moneda con módulo láser',
          },
          {
            id: 'mic-microscopio-trinocular',
            index: 5,
            code: 'RG-MIC-05',
            name: 'Microscopio estereoscópico trinocular',
            shortLabel: 'Microscopio trinocular',
            summary:
              'Microscopio óptico trinocular con puerto para cámara digital e iluminación dual regulable para documentación forense de trazos, tintas y fibras.',
            mediaSrc: REGULA_MIC_GALLERY_PATHS.microscopioTrinocular,
            mediaFit: 'contain',
            imageAlt:
              'Microscopio estereoscópico trinocular Regula con columna iluminada y puerto para cámara',
          },
          {
            id: 'mic-regula-5006',
            index: 6,
            code: 'RG-MIC-06',
            name: 'Microscopio óptico digital (Regula 5006)',
            shortLabel: 'Regula 5006',
            summary:
              'Unidad óptica compacta de alta precisión para inspección macro y micro de documentos, tintas, fibras y grabados de seguridad.',
            mediaSrc: REGULA_MIC_GALLERY_PATHS.regula5006,
            mediaFit: 'contain',
            imageAlt:
              'Microscopio óptico digital Regula 5006 de laboratorio sobre fondo claro',
          },
        ],
      },
      {
        code: 'RG-7310',
        name: 'Mobile Workstation Regula 7310',
        type: 'Estación Móvil de Control',
        scope: 'Control Documental',
        summary:
          'Autenticación exhaustiva de documentos y captura biométrica en campo integrada en un cuerpo robusto diseñado para operaciones de migración y seguridad.',
        deployment: 'Operativo / Campo',
        platforms: ['Hardware', 'Windows'],
        mediaSrc: REGULA_MEDIA_PATHS['RG-7310'],
        mediaFit: 'contain',
        mediaTone: 'light',
        imageAlt: 'Estación móvil robusta Mobile Workstation Regula 7310',
      },
      {
        code: 'RG-3116',
        name: 'Forensic Light Kit Regula 3116',
        type: 'Kit Portátil de Luz Forense',
        scope: 'Criminalística y Campo',
        summary:
          'Conjunto portátil diseñado para búsqueda, visualización y documentación fotográfica de evidencia latente y elementos de seguridad bajo distintas longitudes de onda.',
        deployment: 'Campo / Escena del delito',
        platforms: ['Hardware'],
        mediaSrc: REGULA_MEDIA_PATHS['RG-3116'],
        mediaFit: 'contain',
        mediaTone: 'dark',
        imageAlt:
          'Kit portátil de luz forense Regula 3116 con linternas multiespectrales, gafas con filtro y dispositivo de visualización',
        details: [
          'Fuente de luz forense avanzada',
          'Dispositivo de visualización y captura de evidencia',
          'Gafas de visión con filtros de luz',
        ],
      },
    ],
  },
  {
    id: 'digital-intelligence',
    name: 'Digital Intelligence',
    divisionCode: 'HTI-DI-03',
    categoryLabel: 'Hardware y Software Forense',
    filterGroup: 'inteligencia',
    shortDescription:
      'Estaciones forenses FRED, servidores departamentales, bloqueadores de escritura UltraBlock y licencias EnCase.',
    fullDescription:
      'Actualmente estamos ofreciendo una variedad de productos, servicios de consultoría forense y detección y capacitación electrónica. Nuestros clientes incluyen agencias de aplicación de la ley, agencias gubernamentales, corporaciones y bufetes de abogados de todo el mundo.',
    standards: ['ISO/IEC 27042', 'NIST SP 800-86', 'Cadena Digital'],
    industries: ['Gobierno', 'Seguridad Corporativa', 'Banca y Finanzas'],
    highlights: [
      'Estaciones portátiles y compactas FRED-L y µFRED de alto rendimiento',
      'Servidores forenses FREDC para almacenamiento y gestión de casos departamentales',
      'Bloqueadores de escritura UltraBlock y licenciamiento oficial EnCase Forensic',
    ],
    products: [
      {
        code: 'DI-ENC',
        name: 'EnCase Forensic Software License',
        type: 'Software Forense',
        scope: 'Software',
        summary:
          'Licencia de EnCase Forensic por un (1) año, incluye SMS durante el primer año. Entrega electrónica del software con clave física. La licencia se renueva anualmente.',
        deployment: 'Licencia anual / Llave física',
        platforms: ['Windows'],
        mediaSrc: '/assets/aistudio/image_e19ca5e6.png',
        mediaFit: 'contain',
        mediaTone: 'light',
        imageAlt: 'Logotipo oficial de EnCase Forensic Software License',
      },
      {
        code: 'DI-FREDL',
        name: 'FRED L',
        type: 'Estación Portátil Forense',
        scope: 'Hardware',
        summary:
          'Compacto y eficiente, el equipo portátil forense FRED-L representa la alternativa ideal para el triaje o el análisis forense exhaustivo. Creado con una arquitectura híbrida de Intel.',
        deployment: 'Portátil / Campo',
        platforms: ['Hardware', 'Windows'],
        mediaSrc: '/assets/aistudio/image_d3ef3ec0.png',
        mediaFit: 'contain',
        mediaTone: 'light',
        imageAlt: 'Estación portátil forense FRED L de Digital Intelligence con maletín rígido de transporte',
      },
      {
        code: 'DI-FREDC-DC',
        name: 'FREDC Forensic Data Center',
        type: 'Servidor Forense',
        scope: 'Infraestructura',
        summary:
          'Servidor forense departamental de alto rendimiento con más de 100 instalaciones en todo el mundo. Solución única para adquisición, análisis, gestión de casos, almacenamiento y archivo de pruebas.',
        deployment: 'Centro de datos / Rack',
        platforms: ['Hardware', 'On-Premise'],
        mediaSrc: '/assets/aistudio/image_ff34c16d.png',
        mediaFit: 'contain',
        mediaTone: 'light',
        imageAlt: 'Servidor forense en rack FREDC Forensic Data Center de Digital Intelligence',
      },
      {
        code: 'DI-FREDC-WS',
        name: 'FREDC Workgroup Server',
        type: 'Servidor de Grupo de Trabajo',
        scope: 'Infraestructura',
        summary:
          'Digital Intelligence diseñó esta solución como una alternativa de alto rendimiento y totalmente integrada a los servidores empresariales tradicionales.',
        deployment: 'On-premise / Laboratorio',
        platforms: ['Hardware', 'On-Premise'],
        mediaSrc: '/assets/aistudio/image_1eb1c34f.png',
        mediaFit: 'contain',
        mediaTone: 'light',
        imageAlt: 'Servidor forense FREDC Workgroup Server de Digital Intelligence en gabinete compacto',
      },
      {
        code: 'DI-UFRED',
        name: 'µFRED Compact Portable Power',
        type: 'Estación Compacta Forense',
        scope: 'Hardware',
        summary:
          'Diseñado para satisfacer las necesidades de procesamiento del software forense moderno para computadoras y dispositivos móviles, µFRED es una alternativa económica a las torres forenses tradicionales.',
        deployment: 'Portátil / Laboratorio',
        platforms: ['Hardware', 'Windows'],
        mediaSrc: '/assets/aistudio/image_52522d4a.png',
        mediaFit: 'contain',
        mediaTone: 'light',
        imageAlt: 'Estación forense compacta µFRED Compact Portable Power de Digital Intelligence',
      },
      {
        code: 'DI-UKV5',
        name: 'UltraKit v5',
        type: 'Kit de Bloqueo de Escritura',
        scope: 'Hardware',
        summary:
          'Kit portátil con una selección de los bloqueadores de escritura de hardware UltraBlock más populares, junto con adaptadores y conectores para imágenes de disco con validez forense.',
        deployment: 'Portátil / Campo',
        platforms: ['Hardware'],
        mediaSrc: '/assets/aistudio/image_a7504a93.png',
        mediaFit: 'contain',
        mediaTone: 'light',
        imageAlt: 'Kit portátil de bloqueadores de escritura UltraKit v5 de Digital Intelligence en maletín rígido',
      },
    ],
  },
  {
    id: 'neurotechnology',
    name: 'Neurotechnology',
    divisionCode: 'HTI-BM-04',
    categoryLabel: 'Biometría Multimodal',
    filterGroup: 'identidad-biometria',
    shortDescription:
      'Motores biométricos de alta exactitud para identificación facial, dactilar, iris y voz a gran escala.',
    fullDescription:
      'Arquitecturas ABIS/AFIS de alto rendimiento preparadas para registros civiles, instituciones de seguridad, banca y control de acceso crítico con detección avanzada de suplantación.',
    standards: ['NIST MINEX', 'ANSI/NIST-ITL', 'ISO/IEC 30107-3'],
    industries: ['Gobierno', 'Banca y Finanzas', 'Seguridad Corporativa'],
    highlights: [
      'Fusión multimodal rostro, huellas, palma, iris y firma vocal',
      'Detección de prueba de vida pasiva contra deepfakes y máscaras',
      'Escalabilidad para millones de identidades con respuesta subsegundo',
    ],
    products: [
      {
        code: 'NT-ABIS',
        name: 'MegaMatcher ABIS',
        type: 'Identificación Nacional',
        scope: 'Plataforma',
        summary: 'Plataforma biométrica a gran escala para deduplicación y cotejo criminal o civil.',
        deployment: 'Clúster On-premise',
        platforms: ['On-Premise', 'Linux'],
      },
      {
        code: 'NT-SDK',
        name: 'MegaMatcher SDK',
        type: 'Motor Multimodal',
        scope: 'Integración',
        summary: 'Integración de reconocimiento facial y dactilar en sistemas institucionales existentes.',
        deployment: 'SDK multiplataforma',
        platforms: ['Windows', 'Linux', 'Android', 'iOS'],
      },
      {
        code: 'NT-ID',
        name: 'VeriLook Surveillance',
        type: 'Control Biométrico',
        scope: 'Plataforma',
        summary: 'Identificación facial en tiempo real para infraestructuras críticas y sedes corporativas.',
        deployment: 'Servidor local',
        platforms: ['Windows', 'Linux', 'On-Premise'],
      },
    ],
  },
  {
    id: 'faro',
    name: 'FARO',
    divisionCode: 'HTI-3D-05',
    categoryLabel: 'Escaneo Láser 3D',
    filterGroup: 'escaneo-3d',
    shortDescription:
      'Documentación milimétrica de escenas, siniestros y reconstrucción balística mediante captura espacial láser.',
    fullDescription:
      'Sistemas de metrología y escaneo láser 3D que congelan escenas complejas en nubes de puntos exactas, permitiendo mediciones posteriores, diagramas periciales y recorridos virtuales para tribunales.',
    standards: ['Precisión Milimétrica', 'ASTM E2807', 'Peritaje Visual'],
    industries: ['Laboratorios Forenses', 'Gobierno', 'Seguridad Corporativa'],
    highlights: [
      'Captura panorámica 360° de escenas interiores y exteriores en minutos',
      'Reconstrucción de trayectorias balísticas, impacto y líneas de visión',
      'Exportación directa a diagramas judiciales y entornos VR de inspección',
    ],
    products: [
      {
        code: 'FR-FOCUS',
        name: 'FARO Focus Premium',
        type: 'Escáner Láser 3D',
        scope: 'Captura',
        summary: 'Captura espacial de largo alcance con fidelidad cromática HDR para peritaje de escenas.',
        deployment: 'Campo / Portátil',
        platforms: ['Hardware', 'iOS', 'Android'],
      },
      {
        code: 'FR-ZONE',
        name: 'FARO Zone 3D Expert',
        type: 'Reconstrucción Forense',
        scope: 'Análisis 3D',
        summary: 'Software especializado en análisis de accidentes, crímenes, incendios y trayectorias.',
        deployment: 'Estación de trabajo',
        platforms: ['Windows'],
      },
      {
        code: 'FR-SCENE',
        name: 'FARO SCENE',
        type: 'Procesamiento de Nubes',
        scope: 'Análisis 3D',
        summary: 'Registro, verificación y exportación certificada de nubes de puntos con trazabilidad.',
        deployment: 'Laboratorio / Red local',
        platforms: ['Windows', 'On-Premise'],
      },
    ],
  },
  {
    id: 'searchlight-cyber',
    name: 'Searchlight Cyber',
    divisionCode: 'HTI-DW-06',
    categoryLabel: 'Inteligencia Dark Web',
    filterGroup: 'inteligencia',
    shortDescription:
      'Monitoreo continuo de mercados ocultos, filtraciones de credenciales y actores de ransomware antes del impacto.',
    fullDescription:
      'Visibilidad temprana sobre la deep y dark web para instituciones financieras, agencias de seguridad y equipos CERT. Permite anticipar extorsiones, fugas de datos y ataques dirigidos.',
    standards: ['CTI / STIX-TAXII', 'Alertas Tempranas', 'Monitoreo 24/7'],
    industries: ['Banca y Finanzas', 'Seguridad Corporativa', 'Gobierno'],
    highlights: [
      'Cobertura estructurada de foros clandestinos, mercados y canales cifrados',
      'Detección de credenciales corporativas comprometidas y accesos iniciales',
      'Evidencia histórica de actores de amenaza para atribución e investigación',
    ],
    products: [
      {
        code: 'SC-DARKIQ',
        name: 'DarkIQ Threat Monitoring',
        type: 'Alerta Temprana',
        scope: 'Monitoreo',
        summary: 'Detección automatizada de menciones de marca, BINs bancarios y datos expuestos.',
        deployment: 'Plataforma gestionada',
        platforms: ['Cloud / Web'],
      },
      {
        code: 'SC-CERB',
        name: 'Cerberus Investigación',
        type: 'Análisis de Actores',
        scope: 'Investigación',
        summary: 'Entorno seguro para investigar ecosistemas de ransomware y mercados ilícitos sin exposición.',
        deployment: 'Acceso seguro aislado',
        platforms: ['Cloud / Web', 'On-Premise'],
      },
      {
        code: 'SC-ASM',
        name: 'External Attack Surface',
        type: 'Exposición Externa',
        scope: 'Monitoreo',
        summary: 'Mapeo continuo de activos vulnerables visibles desde internet para equipos defensivos.',
        deployment: 'Nube dedicada',
        platforms: ['Cloud / Web'],
      },
    ],
  },
];

export const USE_CASE_TABS: { id: UseCaseCategory; label: string }[] = [
  { id: 'kyc', label: 'KYC' },
  { id: 'antifraude', label: 'Antifraude' },
  { id: 'ransomware', label: 'Ransomware' },
  { id: 'forense-movil', label: 'Lab Forense' },
];

export const USE_CASES: UseCaseItem[] = [
  {
    id: 'uc-kyc-01',
    code: 'UC-01',
    category: 'kyc',
    categoryLabel: 'Identidad y KYC',
    title: 'Validación documental y biometría en onboarding bancario',
    description:
      'Inspección multiespectral automática de cédulas y pasaportes combinada con prueba de vida facial para impedir aperturas de cuenta con identidades robadas o sintéticas.',
    outcome: 'Reducción verificable de fraude en originación sin fricción para el cliente legítimo.',
    standard: 'ICAO 9303 · ISO/IEC 30107-3',
    relatedBrandId: 'regula',
    relatedBrandName: 'Regula',
  },
  {
    id: 'uc-kyc-02',
    code: 'UC-02',
    category: 'kyc',
    categoryLabel: 'Identidad y KYC',
    title: 'Deduplicación biométrica en registros y licencias',
    description:
      'Cotejo multimodal masivo contra bases históricas de rostros y huellas dactilares para erradicar múltiples identidades bajo un mismo titular.',
    outcome: 'Integridad certificada del padrón institucional y auditoría completa por transacción.',
    standard: 'ANSI/NIST-ITL · NIST MINEX',
    relatedBrandId: 'neurotechnology',
    relatedBrandName: 'Neurotechnology',
  },
  {
    id: 'uc-af-01',
    code: 'UC-03',
    category: 'antifraude',
    categoryLabel: 'Antifraude',
    title: 'Detección temprana de BINs, credenciales y suplantación',
    description:
      'Vigilancia continua en foros y mercados clandestinos para identificar filtraciones de clientes, accesos corporativos en venta y campañas de phishing bancario.',
    outcome: 'Contención proactiva antes de que la información expuesta derive en pérdida financiera.',
    standard: 'CTI STIX/TAXII · Trazabilidad de Actores',
    relatedBrandId: 'searchlight-cyber',
    relatedBrandName: 'Searchlight Cyber',
  },
  {
    id: 'uc-af-02',
    code: 'UC-04',
    category: 'antifraude',
    categoryLabel: 'Antifraude',
    title: 'Investigación interna de fraude y fuga de información',
    description:
      'Adquisición forense preservada de equipos corporativos, correo y mensajería para reconstruir cronologías exactas con valor probatorio laboral y penal.',
    outcome: 'Dictamen técnico respaldado por hashes SHA-256 y cadena de custodia íntegra.',
    standard: 'ISO/IEC 27037 · ISO/IEC 27042',
    relatedBrandId: 'digital-intelligence',
    relatedBrandName: 'Digital Intelligence',
  },
  {
    id: 'uc-rw-01',
    code: 'UC-05',
    category: 'ransomware',
    categoryLabel: 'Ransomware',
    title: 'Inteligencia pre-ataque sobre corredores de acceso inicial',
    description:
      'Alertas inmediatas cuando credenciales de red, VPN o dominios institucionales aparecen en subastas de grupos de ransomware o malware infostealer.',
    outcome: 'Cierre de brechas de exposición externa antes del despliegue de cifrado.',
    standard: 'NIST SP 800-61 · Inteligencia Oscura',
    relatedBrandId: 'searchlight-cyber',
    relatedBrandName: 'Searchlight Cyber',
  },
  {
    id: 'uc-rw-02',
    code: 'UC-06',
    category: 'ransomware',
    categoryLabel: 'Ransomware',
    title: 'Triage rápido de artefactos y atribución de incidentes',
    description:
      'Recolección ordenada y correlación de evidencia digital durante las primeras horas críticas de un incidente para acelerar recuperación y reportes regulatorios.',
    outcome: 'Visibilidad cronológica exacta del vector de entrada y alcance de afectación.',
    standard: 'NIST SP 800-86 · Cadena de Custodia',
    relatedBrandId: 'digital-intelligence',
    relatedBrandName: 'Digital Intelligence',
  },
  {
    id: 'uc-fm-01',
    code: 'UC-07',
    category: 'forense-movil',
    categoryLabel: 'Lab Forense',
    title: 'Extracción avanzada y decodificación de teléfonos bloqueados',
    description:
      'Adquisición forense certificada de terminales iOS y Android con recuperación de comunicaciones, rutas GPS y artefactos de aplicaciones cifradas.',
    outcome: 'Paquetes de evidencia verificables y reproducibles para peritos y fiscalías.',
    standard: 'ISO/IEC 27037 · SHA-256',
    relatedBrandId: 'cellebrite',
    relatedBrandName: 'Cellebrite',
  },
  {
    id: 'uc-fm-02',
    code: 'UC-08',
    category: 'forense-movil',
    categoryLabel: 'Lab Forense',
    title: 'Escaneo láser 3D y preservación milimétrica de escenas',
    description:
      'Documentación espacial en alta resolución para análisis balístico, accidentes de tránsito e inspecciones judiciales con recorridos reproducibles en tribunal.',
    outcome: 'Evidencia física preservada digitalmente de forma permanente e inalterable.',
    standard: 'ASTM E2807 · Metrología 3D',
    relatedBrandId: 'faro',
    relatedBrandName: 'FARO',
  },
];

export const INDUSTRY_TABS: { id: IndustryCategory; label: string }[] = [
  { id: 'gobierno', label: 'Gobierno' },
  { id: 'banca', label: 'Banca' },
  { id: 'laboratorios', label: 'Laboratorios' },
  { id: 'seguridad', label: 'Seguridad' },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'ind-gob-01',
    code: 'SEC-01',
    category: 'gobierno',
    categoryLabel: 'Gobierno y Defensa',
    title: 'Fiscalías, cuerpos de investigación y migración',
    description:
      'Implementación integral de laboratorios forenses digitales, verificación fronteriza de documentos y sistemas ABIS nacionales bajo estrictos protocolos soberanos.',
    mandate: 'Admisibilidad judicial, soberanía de datos y capacitación técnica certificada.',
    compliance: 'ISO 9001:2015 · ISO/IEC 27037',
    recommendedBrandIds: ['cellebrite', 'regula', 'neurotechnology'],
    recommendedLabel: 'Cellebrite · Regula · Neurotechnology',
  },
  {
    id: 'ind-gob-02',
    code: 'SEC-02',
    category: 'gobierno',
    categoryLabel: 'Gobierno y Defensa',
    title: 'Escena criminal y peritaje técnico estatal',
    description:
      'Modernización de unidades de criminalística con escaneo láser 3D portátil e integración de evidencia física y digital en expedientes unificados.',
    mandate: 'Preservación exacta de la escena desde el primer levantamiento de indicios.',
    compliance: 'ASTM E2807 · Protocolos Periciales',
    recommendedBrandIds: ['faro', 'digital-intelligence'],
    recommendedLabel: 'FARO · Digital Intelligence',
  },
  {
    id: 'ind-ban-01',
    code: 'SEC-03',
    category: 'banca',
    categoryLabel: 'Banca y Finanzas',
    title: 'Cumplimiento normativo, KYC y prevención de fraude',
    description:
      'Plataformas de verificación documental instantánea, biometría con prueba de vida y control de listas para bancos, aseguradoras y fintech reguladas en Panamá.',
    mandate: 'Protección de activos, reducción de pérdidas operativas y trazabilidad regulatoria.',
    compliance: 'ICAO 9303 · Lineamientos SBP / GAFI',
    recommendedBrandIds: ['regula', 'neurotechnology'],
    recommendedLabel: 'Regula · Neurotechnology',
  },
  {
    id: 'ind-ban-02',
    code: 'SEC-04',
    category: 'banca',
    categoryLabel: 'Banca y Finanzas',
    title: 'Ciberinteligencia financiera en Dark Web',
    description:
      'Monitoreo especializado para tarjetas, accesos ejecutivos y filtraciones dirigidas al ecosistema bancario regional con alertas verificadas por analistas.',
    mandate: 'Detección temprana y evidencia accionable para comités de riesgo y seguridad.',
    compliance: 'CTI / STIX-TAXII · ISO/IEC 27001',
    recommendedBrandIds: ['searchlight-cyber', 'digital-intelligence'],
    recommendedLabel: 'Searchlight Cyber · Digital Intelligence',
  },
  {
    id: 'ind-lab-01',
    code: 'SEC-05',
    category: 'laboratorios',
    categoryLabel: 'Laboratorios Forenses',
    title: 'Adquisición, análisis e integridad en sala limpia',
    description:
      'Dotación de estaciones forenses, licencias autorizadas, flujos de preservación criptográfica y soporte técnico especializado en sitio para laboratorios acreditados.',
    mandate: 'Reproducibilidad pericial y cero contaminación cruzada de la evidencia.',
    compliance: 'ISO/IEC 17025 · ISO/IEC 27037',
    recommendedBrandIds: ['cellebrite', 'faro'],
    recommendedLabel: 'Cellebrite · FARO',
  },
  {
    id: 'ind-lab-02',
    code: 'SEC-06',
    category: 'laboratorios',
    categoryLabel: 'Laboratorios Forenses',
    title: 'Documentoscopía forense y peritaje óptico',
    description:
      'Comparadores espectrales de laboratorio para peritaje de documentos cuestionados, firmas, billetes y alteraciones microscópicas en procesos civiles y penales.',
    mandate: 'Evidencia óptica documentada con respaldo fotográfico y multiespectral.',
    compliance: 'ASTM E2285 · ISO 9001:2015',
    recommendedBrandIds: ['regula'],
    recommendedLabel: 'Regula',
  },
  {
    id: 'ind-seg-01',
    code: 'SEC-07',
    category: 'seguridad',
    categoryLabel: 'Seguridad Corporativa',
    title: 'Investigaciones internas y respuesta a incidentes',
    description:
      'Herramientas precisas para equipos de auditoría interna, departamentos legales y respuesta a incidentes en corporaciones multinacionales y operadores logísticos.',
    mandate: 'Discreción ejecutiva, velocidad de análisis y valor probatorio indiscutible.',
    compliance: 'ISO/IEC 27042 · NIST SP 800-86',
    recommendedBrandIds: ['digital-intelligence', 'cellebrite'],
    recommendedLabel: 'Digital Intelligence · Cellebrite',
  },
  {
    id: 'ind-seg-02',
    code: 'SEC-08',
    category: 'seguridad',
    categoryLabel: 'Seguridad Corporativa',
    title: 'Protección de infraestructura crítica y control físico',
    description:
      'Convergencia de biometría facial avanzada y vigilancia de amenazas externas para puertos, energía, telecomunicaciones y sedes estratégicas.',
    mandate: 'Control riguroso de identidad física y prevención de intrusiones digitales.',
    compliance: 'ISO/IEC 30107-3 · Resiliencia Operativa',
    recommendedBrandIds: ['neurotechnology', 'searchlight-cyber'],
    recommendedLabel: 'Neurotechnology · Searchlight Cyber',
  },
];

export const CORE_FEATURES = [
  {
    index: '01',
    id: 'analisis-automatizado',
    title: 'Análisis Automatizado',
    subtitle: 'Correlación de alto volumen',
    description:
      'Clasificación inteligente de artefactos móviles, documentos multiespectrales, registros OSINT y señales de amenaza para acelerar el dictamen sin sacrificar rigor.',
    specLabel: 'Triage asistido · Extracción estructurada',
  },
  {
    index: '02',
    id: 'interfaz-precisa',
    title: 'Interfaz Precisa',
    subtitle: 'Diseño orientado a peritos',
    description:
      'Flujos limpios y jerárquicos que permiten inspeccionar líneas de tiempo, comparar muestras biométricas o medir nubes 3D con mínima carga cognitiva.',
    specLabel: 'Trazabilidad visual · Reportes ejecutivos',
  },
  {
    index: '03',
    id: 'cadena-custodia',
    title: 'Integridad y Cadena de Custodia',
    subtitle: 'Evidencia defendible en juicio',
    description:
      'Verificación criptográfica continua, sellos de tiempo auditables y alineación normativa ISO para preservar la validez jurídica de cada hallazgo digital.',
    specLabel: 'SHA-256 · ISO/IEC 27037 · ISO 9001:2015',
  },
];
