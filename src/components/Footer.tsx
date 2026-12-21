import { ArrowUp } from 'lucide-react';
import { CONTACT_INFO, type PageId, type PortfolioContent } from '../data/portfolioData';

interface FooterProps {
  content: PortfolioContent;
  onNavigate: (page: PageId) => void;
  onScrollTop: () => void;
  isMobileLayout?: boolean;
}

export function Footer({
  content,
  onNavigate,
  onScrollTop,
  isMobileLayout = false,
}: FooterProps) {
  return (
    <footer className="mt-16 pt-12 border-t border-[#1C1C1C] flex flex-col gap-10">
      {/* Oversized signature CTA matching reference */}
      <button
        type="button"
        onClick={() => onNavigate('contact')}
        className="group text-left cursor-pointer focus-visible:outline-none"
      >
        <span
          className={`block font-display font-bold tracking-[-0.04em] leading-[0.95] text-[#F4F4F5] group-hover:text-[#4BE8A1] transition-colors duration-200 ${
            isMobileLayout
              ? 'text-5xl'
              : 'text-[clamp(3.25rem,7vw,6.25rem)]'
          }`}
        >
          {content.footer.cta}
        </span>
      </button>

      {/* Bottom copyright row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-[#1A1A1A] text-xs text-[#7C7C85]">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span>{content.footer.copyright}</span>
          <span aria-hidden="true" className="hidden sm:inline text-[#3F3F46]">
            ·
          </span>
          <span className="text-[#8A8A93]">{content.footer.tagline}</span>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <a
            href={`mailto:${CONTACT_INFO.email}`}
            className="text-[#4BE8A1] hover:underline whitespace-nowrap"
          >
            {CONTACT_INFO.email}
          </a>
          <button
            type="button"
            onClick={onScrollTop}
            className="flex items-center gap-1 text-[#A1A1AA] hover:text-[#F4F4F5] transition-colors whitespace-nowrap cursor-pointer"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>{content.footer.backTop}</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
