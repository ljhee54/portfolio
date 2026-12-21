import { Monitor, Tablet, Smartphone } from 'lucide-react';
import type { Language, PortfolioContent, ViewMode } from '../data/portfolioData';

interface TopBarProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  viewMode: ViewMode;
  onChangeViewMode: (mode: ViewMode) => void;
  content: PortfolioContent;
  showDeviceToggle: boolean;
}

const LANGS: { code: Language; label: string }[] = [
  { code: 'fr', label: 'FR' },
  { code: 'en', label: 'EN' },
  { code: 'kr', label: 'KR' },
];

const MODES: { id: ViewMode; icon: typeof Monitor }[] = [
  { id: 'desktop', icon: Monitor },
  { id: 'tablet', icon: Tablet },
  { id: 'mobile', icon: Smartphone },
];

/**
 * Minimal top utility bar providing:
 * 1) Interactive Desktop / Tablet / Mobile mode preview switcher
 * 2) Top-right FR / EN / KR language switcher
 */
export function TopBar({
  lang,
  onChangeLang,
  viewMode,
  onChangeViewMode,
  content,
  showDeviceToggle,
}: TopBarProps) {
  return (
    <div className="w-full flex items-center justify-between gap-4 px-5 py-3 border-b border-[#1A1A1A] bg-[#0A0A0A]/90 backdrop-blur-sm sticky top-0 z-30">
      {/* Left: Device Mode Switcher (hidden on actual narrow mobile screens) */}
      <div className="flex items-center gap-2 min-w-0">
        {showDeviceToggle && (
          <div
            role="group"
            aria-label="Viewport Mode"
            className="flex items-center gap-0.5 p-1 rounded-xl bg-[#121212] border border-[#222222]"
          >
            {MODES.map(({ id, icon: Icon }) => {
              const active = viewMode === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onChangeViewMode(id)}
                  aria-pressed={active}
                  title={content.deviceModes[id]}
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#222222] text-[#F4F4F5]'
                      : 'text-[#7C7C85] hover:text-[#4BE8A1]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span className="hidden sm:inline">{content.deviceModes[id]}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Right: FR / EN / KR Language Switcher */}
      <div
        role="group"
        aria-label="Language"
        className="flex items-center gap-0.5 p-1 rounded-xl bg-[#121212] border border-[#222222] shrink-0"
      >
        {LANGS.map(({ code, label }) => {
          const active = lang === code;
          return (
            <button
              key={code}
              type="button"
              onClick={() => onChangeLang(code)}
              aria-pressed={active}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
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
  );
}
