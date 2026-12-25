import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  ShieldCheck,
  Wrench,
  Layers,
  GraduationCap,
  Landmark,
  Building2,
  Scale,
  Lock,
} from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface SectionActionProps {
  onRequestEvaluation: (topic: string) => void;
}

const SERVICES = [
  {
    code: 'SRV-01',
    title: 'Diseño de Laboratorios Forenses',
    description:
      'Arquitectura técnica integral, aislamiento electromagnético, flujos de sala limpia y dotación llave en mano para entidades judiciales y corporativas.',
    deliverable: 'Planos técnicos · Equipamiento · Acreditación',
    icon: Layers,
  },
  {
    code: 'SRV-02',
    title: 'Implementación e Integración',
    description:
      'Despliegue on-premise o híbrido de lectores documentales, plataformas biométricas ABIS/AFIS y motores OSINT conectados a sus sistemas centrales.',
    deliverable: 'APIs seguras · Pruebas de aceptación · QA',
    icon: Cpu,
  },
  {
    code: 'SRV-03',
    title: 'Soporte Técnico y Licenciamiento',
    description:
      'Renovación autorizada de licencias oficiales, actualización de plantillas documentales, mantenimiento preventivo y atención directa desde Panamá.',
    deliverable: 'Mesa técnica local · SLA institucional',
    icon: Wrench,
  },
  {
    code: 'SRV-04',
    title: 'Aseguramiento y Cadena de Custodia',
    description:
      'Alineación de procedimientos internos bajo ISO 9001:2015 e ISO/IEC 27037 para garantizar trazabilidad verificable y admisibilidad probatoria.',
    deliverable: 'Protocolos operativos · Auditoría de procesos',
    icon: ShieldCheck,
  },
];

export const ServicesSection: React.FC<SectionActionProps> = ({ onRequestEvaluation }) => {
  const headingReveal = useScrollReveal<HTMLDivElement>();
  const gridReveal = useScrollReveal<HTMLDivElement>(0.1);

  return (
    <section
      id="servicios"
      className="relative w-full py-24 sm:py-32 border-t border-[var(--border-divider)] bg-[var(--bg-canvas)] scroll-mt-20 transition-colors duration-300"
    >
      <div className="page-container">
        <div
          ref={headingReveal.ref}
          className={`flex flex-col lg:flex-row lg:items-end justify-between gap-8 lg:gap-12 mb-14 sm:mb-16 reveal-base ${
            headingReveal.isVisible ? 'reveal-visible' : ''
          }`}
        >
          <div className="max-w-[780px] min-w-0">
            <div className="type-eyebrow text-[var(--eyebrow-emerald)] mb-4">
              Servicios Especializados
            </div>
            <h2 className="type-h2 font-semibold text-[var(--ink-primary)]">
              Acompañamiento técnico de principio a fin
            </h2>
            <p className="mt-5 type-lead font-medium text-[var(--ink-secondary)] max-w-[48ch] text-pretty">
              Más allá del suministro tecnológico, estructuramos la operación forense para que cada plataforma entregue resultados auditables desde el primer día.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onRequestEvaluation('Consultoría de servicios técnicos')}
            className="inline-flex items-center gap-2 px-6 py-3 sm:px-7 sm:py-3.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm sm:text-base font-semibold text-[var(--ink-primary)] hover:border-[var(--border-emerald-soft)] transition-all duration-200 shadow-[var(--shadow-card)] whitespace-nowrap shrink-0 self-start lg:self-auto cursor-pointer"
          >
            <span>Solicitar diagnóstico</span>
            <ArrowUpRight className="w-4.5 h-4.5 text-[var(--accent-emerald)] shrink-0" strokeWidth={2.1} />
          </button>
        </div>

        <div
          ref={gridReveal.ref}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 xl:gap-7"
        >
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <article
                key={service.code}
                style={{ transitionDelay: `${index * 70}ms` }}
                className={`group flex flex-col justify-between rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--border-emerald-soft)] hover:-translate-y-1 transition-all duration-300 shadow-[var(--shadow-card)] p-7 sm:p-9 reveal-base ${
                  gridReveal.isVisible ? 'reveal-visible' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--accent-emerald)] group-hover:border-[var(--border-emerald-soft)] transition-colors">
                      <Icon className="w-5.5 h-5.5" strokeWidth={1.6} />
                    </div>
                    <span className="font-mono text-[12px] text-[var(--ink-subtle)] tabular-nums">
                      {service.code}
                    </span>
                  </div>
                  <h3 className="type-h3 font-semibold text-[var(--ink-primary)]">
                    {service.title}
                  </h3>
                  <p className="mt-3 type-body text-[var(--ink-secondary)]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[var(--border-divider)] flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-[12.5px] text-[var(--ink-muted)]">
                    {service.deliverable}
                  </span>
                  <button
                    type="button"
                    onClick={() => onRequestEvaluation(`Servicio: ${service.title}`)}
                    className="inline-flex items-center gap-1.5 text-sm sm:text-base font-semibold text-[var(--accent-emerald)] hover:opacity-80 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Consultar</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 shrink-0" strokeWidth={2.1} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

type TrainingMode = 'presencial' | 'inhouse' | 'virtual';

const TRAINING_TABS: { id: TrainingMode; label: string }[] = [
  { id: 'presencial', label: 'Presencial Panamá' },
  { id: 'inhouse', label: 'In-House Institucional' },
  { id: 'virtual', label: 'Virtual en Vivo' },
];

const TRAINING_PROGRAMS: {
  code: string;
  title: string;
  duration: string;
  level: string;
  focus: string;
  modes: TrainingMode[];
}[] = [
  {
    code: 'TR-01',
    title: 'Extracción y Análisis Forense Móvil Certificado',
    duration: '40 horas',
    level: 'Operativo / Perito',
    focus: 'Adquisición física iOS y Android, decodificación de artefactos, líneas de tiempo e informes judiciales con Cellebrite.',
    modes: ['presencial', 'inhouse'],
  },
  {
    code: 'TR-02',
    title: 'Documentoscopía y Detección de Fraude de Identidad',
    duration: '24 horas',
    level: 'Banca / Migración',
    focus: 'Inspección óptica multiespectral UV/IR, verificación de pasaportes ICAO 9303 y detección de alteraciones con Regula.',
    modes: ['presencial', 'inhouse', 'virtual'],
  },
  {
    code: 'TR-03',
    title: 'Inteligencia OSINT y Monitoreo en Dark Web',
    duration: '32 horas',
    level: 'Analista CTI / SOC',
    focus: 'Recolección estructurada, preservación criptográfica de evidencia web e investigación segura de actores con Searchlight Cyber.',
    modes: ['virtual', 'inhouse'],
  },
  {
    code: 'TR-04',
    title: 'Escaneo Láser 3D y Reconstrucción de Escenas',
    duration: '28 horas',
    level: 'Criminalística',
    focus: 'Captura espacial con FARO Focus, registro de nubes de puntos y elaboración de diagramas periciales y trayectorias.',
    modes: ['presencial', 'inhouse'],
  },
];

export const TrainingSection: React.FC<SectionActionProps> = ({ onRequestEvaluation }) => {
  const [mode, setMode] = useState<TrainingMode>('presencial');
  const headingReveal = useScrollReveal<HTMLDivElement>();
  const listReveal = useScrollReveal<HTMLDivElement>(0.1);

  const visiblePrograms = TRAINING_PROGRAMS.filter((p) => p.modes.includes(mode));

  return (
    <section
      id="entrenamiento"
      className="relative w-full py-24 sm:py-32 border-t border-[var(--border-divider)] bg-[var(--bg-canvas)] scroll-mt-20 transition-colors duration-300"
    >
      <div className="page-container">
        <div
          ref={headingReveal.ref}
          className={`flex flex-col xl:flex-row xl:items-end justify-between gap-8 xl:gap-12 mb-14 sm:mb-16 reveal-base ${
            headingReveal.isVisible ? 'reveal-visible' : ''
          }`}
        >
          <div className="max-w-[780px] min-w-0">
            <div className="type-eyebrow text-[var(--eyebrow-cyan)] mb-4">
              Entrenamiento y Certificación
            </div>
            <h2 className="type-h2 font-semibold text-[var(--ink-primary)]">
              Transferencia de conocimiento para peritos y analistas
            </h2>
            <p className="mt-5 type-lead font-medium text-[var(--ink-secondary)] max-w-[48ch] text-pretty">
              Programas prácticos impartidos por instructores acreditados para fortalecer la capacidad técnica de su equipo bajo estándares internacionales.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar modalidad de entrenamiento"
            className="flex flex-wrap gap-1.5 p-1.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] self-start xl:self-end shrink-0"
          >
            {TRAINING_TABS.map((tab) => {
              const active = mode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setMode(tab.id)}
                  className={`px-4 py-2.5 rounded-lg text-[13.5px] font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cyan)] ${
                    active
                      ? 'bg-[var(--bg-inset)] text-[var(--ink-primary)] shadow-[inset_0_0_0_1px_var(--accent-cyan)]'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          ref={listReveal.ref}
          key={mode}
          className={`rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] divide-y divide-[var(--border-divider)] animate-tab-fade reveal-base ${
            listReveal.isVisible ? 'reveal-visible' : ''
          }`}
        >
          {visiblePrograms.map((program) => (
            <article
              key={program.code}
              className="p-7 sm:p-9 flex flex-col lg:flex-row lg:items-center justify-between gap-6 hover:bg-black/[0.015] dark:hover:bg-white/[0.015] transition-colors"
            >
              <div className="flex items-start gap-5 max-w-[780px]">
                <div className="hidden sm:flex w-12 h-12 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-subtle)] items-center justify-center text-[var(--accent-cyan)] shrink-0 mt-0.5">
                  <GraduationCap className="w-5.5 h-5.5" strokeWidth={1.6} />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 font-mono text-[12px] text-[var(--ink-muted)]">
                    <span className="text-[var(--accent-cyan)] tabular-nums">{program.code}</span>
                    <span aria-hidden="true">·</span>
                    <span>{program.duration}</span>
                    <span aria-hidden="true">·</span>
                    <span>{program.level}</span>
                  </div>
                  <h3 className="mt-2 type-h3 font-semibold text-[var(--ink-primary)]">
                    {program.title}
                  </h3>
                  <p className="mt-2.5 type-body text-[var(--ink-secondary)]">
                    {program.focus}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onRequestEvaluation(`Entrenamiento: ${program.title}`)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 sm:px-7 sm:py-3.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-inset)] text-sm sm:text-base font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-cyan)] transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto cursor-pointer"
              >
                <span>Solicitar calendario</span>
                <ArrowRight className="w-4.5 h-4.5 text-[var(--accent-cyan)] shrink-0" strokeWidth={2.1} />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

const CLIENT_SEGMENTS = [
  {
    code: 'CL-01',
    sector: 'Sector Público y Justicia',
    description:
      'Fiscalías, cuerpos de investigación criminal, autoridades migratorias y unidades de inteligencia estatal en Panamá y Centroamérica.',
    scope: 'Laboratorios · Biometría nacional · Control fronterizo',
    icon: Scale,
  },
  {
    code: 'CL-02',
    sector: 'Banca, Seguros y Fintech',
    description:
      'Bancos de licencia general e internacional, aseguradoras y emisores financieros enfocados en cumplimiento KYC/AML y prevención de fraude.',
    scope: 'Verificación documental · Antifraude · Dark Web',
    icon: Landmark,
  },
  {
    code: 'CL-03',
    sector: 'Infraestructura Crítica',
    description:
      'Operadores portuarios, energía, telecomunicaciones y logística estratégica con altos estándares de continuidad y seguridad física.',
    scope: 'Control biométrico · Inteligencia de amenazas',
    icon: Building2,
  },
  {
    code: 'CL-04',
    sector: 'Corporaciones y Firmas Legales',
    description:
      'Departamentos de auditoría interna, cumplimiento y respuesta a incidentes que exigen preservación forense discreta y verificable.',
    scope: 'Forense digital · E-Discovery · Triage',
    icon: Lock,
  },
];

export const ClientsSection: React.FC = () => {
  const headingReveal = useScrollReveal<HTMLDivElement>();
  const gridReveal = useScrollReveal<HTMLDivElement>(0.1);

  return (
    <section
      id="clientes"
      className="relative w-full pt-24 sm:pt-32 pb-10 border-t border-[var(--border-divider)] bg-[var(--bg-canvas)] scroll-mt-20 transition-colors duration-300"
    >
      <div className="page-container">
        <div
          ref={headingReveal.ref}
          className={`max-w-[820px] mb-14 sm:mb-16 reveal-base ${headingReveal.isVisible ? 'reveal-visible' : ''}`}
        >
          <div className="type-eyebrow text-[var(--eyebrow-emerald)] mb-4">
            Clientes y Sectores Atendidos
          </div>
          <h2 className="type-h2 font-semibold text-[var(--ink-primary)]">
            Confianza institucional donde el margen de error es nulo
          </h2>
          <p className="mt-5 type-lead font-medium text-[var(--ink-secondary)] max-w-[52ch] text-pretty">
            Por acuerdos de confidencialidad operativa, resguardamos la identidad específica de cada institución atendida. Acompañamos a organizaciones líderes en cuatro frentes estratégicos.
          </p>
        </div>

        <div
          ref={gridReveal.ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {CLIENT_SEGMENTS.map((segment, index) => {
            const Icon = segment.icon;
            return (
              <article
                key={segment.code}
                style={{ transitionDelay: `${index * 65}ms` }}
                className={`group flex flex-col justify-between rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--border-emerald-soft)] hover:-translate-y-1 transition-all duration-300 shadow-[var(--shadow-card)] p-7 reveal-base ${
                  gridReveal.isVisible ? 'reveal-visible' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-11 h-11 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--accent-emerald)]">
                      <Icon className="w-5 h-5" strokeWidth={1.6} />
                    </div>
                    <span className="font-mono text-[11.5px] text-[var(--ink-subtle)] tabular-nums">
                      {segment.code}
                    </span>
                  </div>
                  <h3 className="text-[clamp(1.22rem,1.4vw,1.42rem)] font-semibold tracking-[-0.01em] leading-[1.22] text-[var(--ink-primary)]">
                    {segment.sector}
                  </h3>
                  <p className="mt-2.5 type-body text-[var(--ink-secondary)]">
                    {segment.description}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[var(--border-divider)] font-mono text-[11.5px] text-[var(--ink-muted)]">
                  {segment.scope}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
