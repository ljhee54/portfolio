import { useState } from 'react';
import {
  Menu,
  X,
  Home,
  User,
  Briefcase,
  Layers,
  Mail,
  Download,
  Eye,
  Loader2,
} from 'lucide-react';
import {
  ASSETS,
  CONTACT_INFO,
  type Language,
  type PageId,
  type PortfolioContent,
} from '../data/portfolioData';

interface MobileHeaderProps {
  content: PortfolioContent;
  activePage: PageId;
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onNavigate: (page: PageId) => void;
  onOpenCvPreview: () => void;
  onDownloadCv: () => void;
  isDownloadingCv: boolean;
}

const NAV_ITEMS: { id: PageId; icon: typeof Home }[] = [
  { id: 'home', icon: Home },
  { id: 'about', icon: User },
  { id: 'projects', icon: Briefcase },
  { id: 'stack', icon: Layers },
  { id: 'contact', icon: Mail },
];

const LANGS: { code: Language; label: string }[] = [
  { code: 'fr', label: 'FR' },
  { code: 'en', label: 'EN' },
  { code: 'kr', label: 'KR' },
];

export function MobileHeader({
  content,
  activePage,
  lang,
  onChangeLang,
  onNavigate,
  onOpenCvPreview,
  onDownloadCv,
  isDownloadingCv,
}: MobileHeaderProps) {
  const [open, setOpen] = useState(false);

  const handleNav = (page: PageId) => {
    onNavigate(page);
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0B0B0B]/95 backdrop-blur-md border-b border-[#1F1F1F]">
      <div className="flex items-center justify-between gap-2 px-4 py-3">
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center gap-2.5 min-w-0 cursor-pointer"
        >
          <img
            src={ASSETS.portrait}
            alt="Junhee Lee"
            referrerPolicy="no-referrer"
            className="w-8 h-8 rounded-lg object-cover object-[50%_28%] portrait-bw border border-[#2A2A2A] shrink-0"
          />
          <span className="font-display font-semibold text-sm text-[#F4F4F5] whitespace-nowrap truncate">
            {CONTACT_INFO.name}
          </span>
        </button>

        <div className="flex items-center gap-2 shrink-0">
          {/* Compact FR / EN / KR switcher */}
          <div className="flex items-center bg-[#141414] border border-[#242424] rounded-lg p-0.5">
            {LANGS.map((item) => (
              <button
                key={item.code}
                type="button"
                onClick={() => onChangeLang(item.code)}
                className={`px-1.5 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  lang === item.code
                    ? 'bg-[#262626] text-[#F4F4F5]'
                    : 'text-[#8A8A93] hover:text-[#4BE8A1]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="w-9 h-9 flex items-center justify-center rounded-lg bg-[#141414] border border-[#242424] text-[#F4F4F5] hover:border-[#3A3A3A] cursor-pointer"
          >
            {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Expandable Drawer */}
      {open && (
        <div className="border-t border-[#1F1F1F] bg-[#0B0B0B] px-5 py-5 flex flex-col gap-5">
          {/* Status badge */}
          <div className="w-fit rounded-full bg-[#072C1D] border border-[#0E4A31] px-3 py-1 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#4BE8A1]" aria-hidden="true" />
            <span className="text-xs font-medium text-[#4BE8A1] whitespace-nowrap">
              {content.statusBadge}
            </span>
          </div>

          {/* Nav items with matching 1.5x hover behavior on inactive */}
          <nav className="flex flex-col gap-1 overflow-visible">
            {NAV_ITEMS.map(({ id, icon: Icon }) => {
              const isActive = activePage === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleNav(id)}
                  className={
                    isActive
                      ? 'flex items-center gap-3 w-full px-3.5 py-2.5 rounded-xl bg-[#181818] border border-[#262626] text-[#F4F4F5] text-sm font-medium text-left'
                      : 'nav-item-inactive flex items-center gap-3 w-fit px-3.5 py-2.5 rounded-xl text-[#9A9AA3] text-sm font-medium text-left cursor-pointer'
                  }
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{content.nav[id]}</span>
                </button>
              );
            })}
          </nav>

          <div className="flex flex-col gap-2 pt-2 border-t border-[#1F1F1F]">
            <button
              type="button"
              disabled={isDownloadingCv}
              onClick={() => {
                setOpen(false);
                onDownloadCv();
              }}
              className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-[#4BE8A1] text-[#071A11] text-xs font-semibold whitespace-nowrap cursor-pointer disabled:opacity-70"
            >
              {isDownloadingCv ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Download className="w-3.5 h-3.5" />
              )}
              <span>{content.actions.downloadCv}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onOpenCvPreview();
              }}
              className="flex items-center justify-center gap-2 w-full py-2 px-4 rounded-xl border border-[#262626] text-[#A1A1AA] text-xs font-medium whitespace-nowrap cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>{content.actions.previewCv}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
