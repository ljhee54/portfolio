import { useState } from 'react';
import { ASSETS } from '../data/portfolioData';

type LogoKey = keyof typeof ASSETS.logos;

interface LogoPlateProps {
  logoKey: LogoKey;
  alt: string;
  size?: 'sm' | 'md' | 'lg';
}

const FALLBACK_LABELS: Record<LogoKey, string> = {
  samsung: 'SAMSUNG',
  enseeiht: 'N7',
  strasbourg: 'UniStras',
  hongik: 'HU',
};

/**
 * Uniform dark monochrome institutional logo frame so Samsung, ENSEEIHT,
 * Université de Strasbourg, and Hongik University blend seamlessly with
 * the dark obsidian aesthetic.
 */
export function LogoPlate({ logoKey, alt, size = 'md' }: LogoPlateProps) {
  const [failed, setFailed] = useState(false);

  const dims =
    size === 'sm'
      ? 'w-14 h-10 px-2 py-1.5 rounded-lg'
      : size === 'lg'
        ? 'w-28 h-16 px-3.5 py-2.5 rounded-xl'
        : 'w-24 h-12 px-3 py-2 rounded-xl';

  // Hongik crest is circular 1:1, give slightly tighter vertical padding
  const imgClass =
    logoKey === 'hongik'
      ? 'max-h-[92%] max-w-full object-contain logo-mono'
      : logoKey === 'enseeiht'
        ? 'max-h-[96%] max-w-[96%] object-contain logo-mono'
        : 'max-h-[82%] max-w-[94%] object-contain logo-mono';

  return (
    <div
      className={`shrink-0 flex items-center justify-center bg-[#181818] border border-[#262626] group-hover:border-[#3A3A3A] transition-colors ${dims}`}
    >
      {!failed ? (
        <img
          src={ASSETS.logos[logoKey]}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={imgClass}
        />
      ) : (
        <span className="font-mono-tech text-[11px] font-semibold tracking-wider text-zinc-300">
          {FALLBACK_LABELS[logoKey]}
        </span>
      )}
    </div>
  );
}
