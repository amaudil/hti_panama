import { useCallback, useEffect, useState } from 'react';
import { Header, type NavSectionId } from './components/Header';
import { Hero } from './components/Hero';
import { ProductEcosystem } from './components/ProductEcosystem';
import {
  ServicesSection,
  TrainingSection,
  ClientsSection,
} from './components/InstitutionalSections';
import { UseCasesIndustries } from './components/UseCasesIndustries';
import { CoreFeatures } from './components/CoreFeatures';
import { ClosingFooter } from './components/ClosingFooter';
import { ScrollToTopButton } from './components/ScrollToTopButton';
import { FloatingDock } from './components/FloatingDock';
import {
  ProductDetailModal,
  ContactModal,
  SearchModal,
  LegalModal,
} from './components/InteractiveModals';
import {
  PARTNER_BRANDS,
  type BrandId,
  type PartnerBrand,
} from './data/forensicData';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState<NavSectionId>('inicio');
  const [selectedBrand, setSelectedBrand] = useState<PartnerBrand | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactTopic, setContactTopic] = useState('Evaluación institucional');
  const [searchOpen, setSearchOpen] = useState(false);
  const [legalTab, setLegalTab] = useState<'aviso' | 'privacidad' | 'calidad' | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const anyModalOpen = Boolean(selectedBrand || contactOpen || searchOpen || legalTab);

  const navigateToSection = useCallback((sectionId: string) => {
    const validIds: NavSectionId[] = [
      'inicio',
      'productos',
      'servicios',
      'entrenamiento',
      'clientes',
      'contacto',
    ];
    if (validIds.includes(sectionId as NavSectionId)) {
      setActiveSection(sectionId as NavSectionId);
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleInspectBrandById = useCallback((brandId: BrandId) => {
    const found = PARTNER_BRANDS.find((b) => b.id === brandId) || null;
    setSelectedBrand(found);
  }, []);

  const handleOpenContact = useCallback((topic = 'Evaluación institucional') => {
    setContactTopic(topic);
    setContactOpen(true);
  }, []);

  // Track active section in top navbar via IntersectionObserver
  useEffect(() => {
    const sectionIds: NavSectionId[] = [
      'inicio',
      'productos',
      'servicios',
      'entrenamiento',
      'clientes',
      'contacto',
    ];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const id = visible[0].target.id as NavSectionId;
          if (sectionIds.includes(id)) {
            setActiveSection(id);
          }
        }
      },
      { rootMargin: '-22% 0px -45% 0px', threshold: [0.1, 0.3, 0.6] }
    );

    sectionIds.forEach((id) => {
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    });

    return () => observer.disconnect();
  }, []);

  // Keyboard shortcut "/" or Cmd/Ctrl+K to open search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
        return;
      }

      if (!isTyping && e.key === '/' && !contactOpen && !selectedBrand && !legalTab) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [contactOpen, selectedBrand, legalTab]);

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[var(--bg-canvas)] text-[var(--ink-primary)] selection:bg-[#22c55e]/25 transition-colors duration-300">
      <Header
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
        onNavigate={navigateToSection}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenContact={handleOpenContact}
        onMobileMenuChange={setMobileMenuOpen}
      />

      <main className="w-full">
        <Hero
          onRequestEvaluation={() => handleOpenContact('Evaluación de soluciones forenses')}
          onViewProducts={() => navigateToSection('productos')}
        />

        <ProductEcosystem onSelectBrand={(brand) => setSelectedBrand(brand)} />

        <ServicesSection onRequestEvaluation={handleOpenContact} />

        <CoreFeatures />

        <TrainingSection onRequestEvaluation={handleOpenContact} />

        <ClientsSection />

        <UseCasesIndustries
          onInspectBrand={handleInspectBrandById}
          onRequestEvaluation={handleOpenContact}
        />
      </main>

      <ClosingFooter
        onRequestEvaluation={handleOpenContact}
        onOpenLegal={(tab) => setLegalTab(tab)}
        onNavigateSection={(id) => navigateToSection(id)}
      />

      <ProductDetailModal
        brand={selectedBrand}
        onClose={() => setSelectedBrand(null)}
        onRequestQuote={handleOpenContact}
        onSelectBrand={(brand) => setSelectedBrand(brand)}
      />

      <ContactModal
        isOpen={contactOpen}
        initialTopic={contactTopic}
        onClose={() => setContactOpen(false)}
      />

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectBrand={handleInspectBrandById}
        onNavigateSection={(sec) => navigateToSection(sec)}
      />

      <LegalModal
        activeTab={legalTab}
        onChangeTab={(tab) => setLegalTab(tab)}
        onClose={() => setLegalTab(null)}
      />

      <FloatingDock
        activeSection={activeSection}
        hiddenByOverlay={anyModalOpen || mobileMenuOpen}
        onNavigate={navigateToSection}
        onOpenContact={handleOpenContact}
      />

      <ScrollToTopButton hidden={anyModalOpen || mobileMenuOpen} />
    </div>
  );
}
