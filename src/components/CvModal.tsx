import { useEffect, useState } from 'react';
import { Download, Loader2, X } from 'lucide-react';
import { ASSETS, type Language, type PortfolioContent } from '../data/portfolioData';
import { CvDocument } from './CvDocument';

interface CvModalProps {
  open: boolean;
  onClose: () => void;
  content: PortfolioContent;
  activeLang: Language;
  onDownloadCv: (lang: Language) => void;
  isGenerating: boolean;
}

const CV_LANG_TABS: { code: Language; label: string }[] = [
  { code: 'fr', label: 'FR' },
  { code: 'en', label: 'EN' },
  { code: 'kr', label: 'KR' },
];

export function CvModal({
  open,
  onClose,
  content,
  activeLang,
  onDownloadCv,
  isGenerating,
}: CvModalProps) {
  const [modalLang, setModalLang] = useState<Language>(activeLang);

  useEffect(() => {
    if (open) {
      setModalLang(activeLang);
    }
  }, [open, activeLang]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={content.cvModalTitle}
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl h-[90vh] flex flex-col rounded-2xl bg-[#121212] border border-[#262626] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header with FR / EN / KR CV tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3.5 border-b border-[#222222] bg-[#0F0F0F]">
          <div className="flex items-center gap-3 min-w-0">
            <h2 className="font-display font-semibold text-sm sm:text-base text-[#F4F4F5] truncate">
              {content.cvModalTitle}
            </h2>
            <div
              role="group"
              aria-label="CV Language"
              className="flex items-center gap-0.5 p-0.5 rounded-lg bg-[#1A1A1A] border border-[#2A2A2A] shrink-0"
            >
              {CV_LANG_TABS.map(({ code, label }) => {
                const selected = modalLang === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setModalLang(code)}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      selected
                        ? 'bg-[#4BE8A1] text-[#071A11]'
                        : 'text-[#8A8A93] hover:text-[#4BE8A1]'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onDownloadCv(modalLang)}
              disabled={isGenerating}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#4BE8A1] text-[#071A11] text-xs font-semibold hover:bg-[#62EEAF] transition-colors whitespace-nowrap cursor-pointer disabled:opacity-70"
            >
              {isGenerating ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Download className="w-3.5 h-3.5" />
              )}
              <span>
                {content.actions.downloadCv} ({modalLang.toUpperCase()})
              </span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label={content.actions.close}
              className="w-9 h-9 flex items-center justify-center rounded-lg border border-[#2A2A2A] text-[#A1A1AA] hover:text-[#F4F4F5] hover:border-[#3F3F46] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body: EN & FR show uploaded original PDFs; KR shows live A4 Korean CV */}
        <div className="flex-1 bg-[#1C1C1E] overflow-auto">
          {modalLang === 'fr' || modalLang === 'en' ? (
            <iframe
              src={modalLang === 'fr' ? ASSETS.cvPdfFr : ASSETS.cvPdf}
              title={content.cvModalTitle}
              className="w-full h-full border-0 min-h-[600px]"
            />
          ) : (
            <div className="w-full min-h-full py-6 px-4 flex justify-center items-start overflow-x-auto">
              <div className="shadow-[0_18px_50px_rgba(0,0,0,0.55)] rounded-sm overflow-hidden shrink-0 origin-top scale-[0.5] sm:scale-[0.72] md:scale-[0.88] lg:scale-[0.96] mb-[-500px] sm:mb-[-280px] md:mb-[-120px] lg:mb-[-40px]">
                <CvDocument lang={modalLang} />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
