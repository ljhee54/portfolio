import { useState } from 'react';
import {
  Home,
  User,
  Briefcase,
  Layers,
  Mail,
  Download,
  Phone,
  MapPin,
  FileText,
  Eye,
  Loader2,
} from 'lucide-react';
import {
  ASSETS,
  CONTACT_INFO,
  type PageId,
  type PortfolioContent,
} from '../data/portfolioData';

interface SidebarProps {
  content: PortfolioContent;
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenCvPreview: () => void;
  onDownloadCv: () => void;
  isDownloadingCv: boolean;
  compact?: boolean;
}

const NAV_ITEMS: { id: PageId; icon: typeof Home }[] = [
  { id: 'home', icon: Home },
  { id: 'about', icon: User },
  { id: 'projects', icon: Briefcase },
  { id: 'stack', icon: Layers },
  { id: 'contact', icon: Mail },
];

export function Sidebar({
  content,
  activePage,
  onNavigate,
  onOpenCvPreview,
  onDownloadCv,
  isDownloadingCv,
  compact = false,
}: SidebarProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <aside
      className={`relative z-30 shrink-0 flex flex-col justify-between bg-[#0B0B0B] border-r border-[#1F1F1F] overflow-visible ${
        compact ? 'w-[216px] px-4 py-6' : 'w-[268px] px-7 py-8'
      }`}
    >
      <div className="flex flex-col gap-6 sticky top-6">
        {/* Monochrome Portrait Card */}
        <div className="flex flex-col gap-3">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="group relative w-full aspect-square rounded-2xl overflow-hidden bg-[#141414] border border-[#242424] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4BE8A1]"
            aria-label={CONTACT_INFO.name}
          >
            {!imgError ? (
              <img
                src={ASSETS.portrait}
                alt="Junhee Lee black and white portrait"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover object-[50%_28%] portrait-bw group-hover:scale-[1.03] transition-transform duration-300"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-[#181818] text-zinc-400 font-display text-3xl font-bold">
                JL
              </div>
            )}
          </button>

          {/* Exact "Available for Work" badge matching reference */}
          <div className="w-full rounded-full bg-[#072C1D] border border-[#0E4A31] px-3 py-1.5 flex items-center justify-center gap-2">
            <span
              className="w-2 h-2 rounded-full bg-[#4BE8A1] shrink-0"
              aria-hidden="true"
            />
            <span className="text-[12px] font-medium tracking-wide text-[#4BE8A1] whitespace-nowrap truncate">
              {content.statusBadge}
            </span>
          </div>
        </div>

        {/* Navigation Menu — inactive items scale 1.5x & turn #4BE8A1 on hover */}
        <nav aria-label="Primary Navigation" className="flex flex-col gap-1 overflow-visible">
          {NAV_ITEMS.map(({ id, icon: Icon }) => {
            const isActive = activePage === id;
            const label = content.nav[id];
            return (
              <button
                key={id}
                type="button"
                onClick={() => onNavigate(id)}
                aria-current={isActive ? 'page' : undefined}
                className={
                  isActive
                    ? 'relative flex items-center gap-3 w-full px-3.5 py-2.5 rounded-xl bg-[#181818] border border-[#262626] text-[#F4F4F5] text-sm font-medium text-left whitespace-nowrap shrink-0 cursor-default'
                    : 'nav-item-inactive relative z-10 hover:z-40 flex items-center gap-3 w-fit min-w-[130px] px-3.5 py-2.5 rounded-xl text-[#9A9AA3] text-sm font-medium text-left whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#4BE8A1]'
                }
              >
                <Icon className="w-4 h-4 shrink-0 transition-colors" strokeWidth={1.8} />
                <span className="whitespace-nowrap">{label}</span>
              </button>
            );
          })}
        </nav>

        {/* Subtle dotted divider */}
        <div className="dotted-line-x w-full" aria-hidden="true" />

        {/* Dedicated CV Download + Preview Block */}
        <div className="flex flex-col gap-2">
          <button
            type="button"
            onClick={onDownloadCv}
            disabled={isDownloadingCv}
            className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-[#4BE8A1] text-[#071A11] text-xs font-semibold hover:bg-[#62EEAF] transition-colors whitespace-nowrap cursor-pointer disabled:opacity-70"
          >
            {isDownloadingCv ? (
              <Loader2 className="w-3.5 h-3.5 shrink-0 animate-spin" />
            ) : (
              <Download className="w-3.5 h-3.5 shrink-0" />
            )}
            <span>{content.actions.downloadCv}</span>
          </button>
          <button
            type="button"
            onClick={onOpenCvPreview}
            className="flex items-center justify-center gap-2 w-full py-2 px-3 rounded-xl bg-transparent border border-[#262626] text-[#A1A1AA] hover:text-[#F4F4F5] hover:border-[#3A3A3A] text-xs font-medium transition-colors whitespace-nowrap cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5 shrink-0" />
            <span>{content.actions.previewCv}</span>
          </button>
        </div>
      </div>

      {/* Bottom Contact Icon Strip */}
      <div className="pt-8 flex items-center justify-center gap-4 text-[#7C7C85]">
        <a
          href={`mailto:${CONTACT_INFO.email}`}
          aria-label="Email"
          title={CONTACT_INFO.email}
          className="p-1.5 hover:text-[#4BE8A1] transition-colors"
        >
          <Mail className="w-4 h-4" />
        </a>
        <a
          href={CONTACT_INFO.phoneHref}
          aria-label="Phone"
          title={CONTACT_INFO.phoneDisplay}
          className="p-1.5 hover:text-[#4BE8A1] transition-colors"
        >
          <Phone className="w-4 h-4" />
        </a>
        <button
          type="button"
          onClick={() => onNavigate('contact')}
          aria-label="Location"
          title={CONTACT_INFO.cityCountry}
          className="p-1.5 hover:text-[#4BE8A1] transition-colors cursor-pointer"
        >
          <MapPin className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={onDownloadCv}
          aria-label="CV PDF"
          title={content.actions.downloadCv}
          className="p-1.5 hover:text-[#4BE8A1] transition-colors cursor-pointer"
        >
          <FileText className="w-4 h-4" />
        </button>
      </div>
    </aside>
  );
}
