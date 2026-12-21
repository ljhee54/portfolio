import { useEffect, useRef, useState } from 'react';
import {
  PORTFOLIO_CONTENT,
  type Language,
  type PageId,
  type ViewMode,
} from './data/portfolioData';
import { Sidebar } from './components/Sidebar';
import { MobileHeader } from './components/MobileHeader';
import { TopBar } from './components/TopBar';
import { Footer } from './components/Footer';
import { CvModal } from './components/CvModal';
import { CvDocument } from './components/CvDocument';
import { exportCvPdf } from './utils/cvExport';
import { HomeView } from './components/views/HomeView';
import { AboutView } from './components/views/AboutView';
import { ProjectsView } from './components/views/ProjectsView';
import { StackView } from './components/views/StackView';
import { ContactView } from './components/views/ContactView';

function detectScreenMode(): ViewMode {
  if (typeof window === 'undefined') return 'desktop';
  if (window.innerWidth < 768) return 'mobile';
  if (window.innerWidth < 1024) return 'tablet';
  return 'desktop';
}

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [activePage, setActivePage] = useState<PageId>('home');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [isDownloadingCv, setIsDownloadingCv] = useState(false);

  const [screenMode, setScreenMode] = useState<ViewMode>(detectScreenMode);
  const [previewMode, setPreviewMode] = useState<ViewMode>('desktop');

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const cvEnRef = useRef<HTMLDivElement>(null);
  const cvKrRef = useRef<HTMLDivElement>(null);

  const handleDownloadCv = async (targetLang: Language = lang) => {
    if (isDownloadingCv) return;
    setIsDownloadingCv(true);
    try {
      const targetEl =
        targetLang === 'en'
          ? cvEnRef.current
          : targetLang === 'kr'
            ? cvKrRef.current
            : null;
      await exportCvPdf(targetLang, targetEl);
    } catch (err) {
      console.error('Failed to export CV PDF:', err);
    } finally {
      setIsDownloadingCv(false);
    }
  };

  useEffect(() => {
    const handleResize = () => {
      setScreenMode(detectScreenMode());
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === 'kr' ? 'ko' : lang;
  }, [lang]);

  // Effective layout mode: on actual phones force mobile; otherwise honor user preview toggle
  const showDeviceToggle = screenMode !== 'mobile';
  const effectiveMode: ViewMode =
    screenMode === 'mobile'
      ? 'mobile'
      : previewMode === 'desktop' && screenMode === 'tablet'
        ? 'tablet'
        : previewMode;

  const isFramedPreview = showDeviceToggle && previewMode !== 'desktop';
  const isMobileLayout = effectiveMode === 'mobile';
  const isTabletLayout = effectiveMode === 'tablet';

  const content = PORTFOLIO_CONTENT[lang];

  const scrollToTop = () => {
    if (isFramedPreview && scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
    if (page !== 'projects') {
      setSelectedProjectId(null);
    }
    scrollToTop();
  };

  const handleSelectProject = (projectId: string) => {
    setActivePage('projects');
    setSelectedProjectId(projectId);
    scrollToTop();
  };

  const renderMainContent = () => {
    switch (activePage) {
      case 'home':
        return (
          <HomeView
            content={content}
            effectiveMode={effectiveMode}
            onNavigate={handleNavigate}
            onSelectProject={handleSelectProject}
            onOpenCvPreview={() => setCvModalOpen(true)}
            onDownloadCv={() => handleDownloadCv(lang)}
            isDownloadingCv={isDownloadingCv}
          />
        );
      case 'about':
        return (
          <AboutView
            content={content}
            effectiveMode={effectiveMode}
            onNavigate={handleNavigate}
            onOpenCvPreview={() => setCvModalOpen(true)}
            onDownloadCv={() => handleDownloadCv(lang)}
            isDownloadingCv={isDownloadingCv}
          />
        );
      case 'projects':
        return (
          <ProjectsView
            content={content}
            effectiveMode={effectiveMode}
            selectedProjectId={selectedProjectId}
            onSelectProject={(id) => {
              setSelectedProjectId(id);
              scrollToTop();
            }}
          />
        );
      case 'stack':
        return <StackView content={content} effectiveMode={effectiveMode} />;
      case 'contact':
        return (
          <ContactView
            content={content}
            effectiveMode={effectiveMode}
            onOpenCvPreview={() => setCvModalOpen(true)}
            onDownloadCv={() => handleDownloadCv(lang)}
            isDownloadingCv={isDownloadingCv}
          />
        );
    }
  };

  // Real Mobile layout (full screen phone OR mobile preview frame)
  const renderPortfolioShell = () => {
    if (isMobileLayout) {
      return (
        <div className="min-h-full w-full flex flex-col bg-[#0A0A0A]">
          <MobileHeader
            content={content}
            activePage={activePage}
            lang={lang}
            onChangeLang={setLang}
            onNavigate={handleNavigate}
            onOpenCvPreview={() => setCvModalOpen(true)}
            onDownloadCv={() => handleDownloadCv(lang)}
            isDownloadingCv={isDownloadingCv}
          />
          <main className="flex-1 w-full px-5 py-6">
            {renderMainContent()}
            <Footer
              content={content}
              onNavigate={handleNavigate}
              onScrollTop={scrollToTop}
              isMobileLayout
            />
          </main>
        </div>
      );
    }

    return (
      <div className="min-h-full w-full flex bg-[#0A0A0A]">
        <Sidebar
          content={content}
          activePage={activePage}
          onNavigate={handleNavigate}
          onOpenCvPreview={() => setCvModalOpen(true)}
          onDownloadCv={() => handleDownloadCv(lang)}
          isDownloadingCv={isDownloadingCv}
          compact={isTabletLayout}
        />
        <main
          className={`flex-1 min-w-0 ${
            isTabletLayout ? 'px-7 py-8' : 'px-10 lg:px-14 xl:px-20 py-10'
          }`}
        >
          <div className="max-w-[980px] mx-auto w-full">
            {renderMainContent()}
            <Footer
              content={content}
              onNavigate={handleNavigate}
              onScrollTop={scrollToTop}
            />
          </div>
        </main>
      </div>
    );
  };

  return (
    <div className="min-h-screen w-full bg-[#0A0A0A] text-[#F4F4F5] flex flex-col">
      {/* Top utility bar with Device Mode Switcher & FR/EN/KR Language Switcher */}
      {(showDeviceToggle || screenMode !== 'mobile') && (
        <TopBar
          lang={lang}
          onChangeLang={setLang}
          viewMode={previewMode}
          onChangeViewMode={setPreviewMode}
          content={content}
          showDeviceToggle={showDeviceToggle}
        />
      )}

      {/* Main viewport container: Full-width in Desktop mode, crisp centered frame in Tablet/Mobile preview */}
      {isFramedPreview ? (
        <div className="flex-1 w-full bg-[#050505] py-8 px-4 flex justify-center items-start overflow-x-auto">
          <div
            ref={scrollContainerRef}
            className={`w-full bg-[#0A0A0A] border border-[#2A2A2A] rounded-[28px] shadow-[0_24px_80px_rgba(0,0,0,0.85)] overflow-y-auto overflow-x-hidden transition-[max-width] duration-300 ${
              previewMode === 'mobile'
                ? 'max-w-[390px] h-[calc(100vh-110px)] min-h-[640px]'
                : 'max-w-[768px] h-[calc(100vh-110px)] min-h-[700px]'
            }`}
          >
            {renderPortfolioShell()}
          </div>
        </div>
      ) : (
        <div className="flex-1 w-full">{renderPortfolioShell()}</div>
      )}

      {/* Inline PDF CV Preview & Download Modal (FR / EN / KR) */}
      <CvModal
        open={cvModalOpen}
        onClose={() => setCvModalOpen(false)}
        content={content}
        activeLang={lang}
        onDownloadCv={handleDownloadCv}
        isGenerating={isDownloadingCv}
      />

      {/* Off-screen A4 CV targets for crisp EN / KR PDF generation */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          left: '-9999px',
          top: 0,
          pointerEvents: 'none',
          opacity: 1,
          zIndex: -1,
        }}
      >
        <CvDocument ref={cvEnRef} lang="en" />
        <CvDocument ref={cvKrRef} lang="kr" />
      </div>
    </div>
  );
}
