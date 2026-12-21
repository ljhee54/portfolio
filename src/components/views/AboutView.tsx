import { MapPin, ArrowRight, Download, Eye, FileText, Loader2 } from 'lucide-react';
import {
  type PageId,
  type PortfolioContent,
  type ViewMode,
} from '../../data/portfolioData';
import { LogoPlate } from '../LogoPlate';

interface AboutViewProps {
  content: PortfolioContent;
  effectiveMode: ViewMode;
  onNavigate: (page: PageId) => void;
  onOpenCvPreview: () => void;
  onDownloadCv: () => void;
  isDownloadingCv: boolean;
}

export function AboutView({
  content,
  effectiveMode,
  onNavigate,
  onOpenCvPreview,
  onDownloadCv,
  isDownloadingCv,
}: AboutViewProps) {
  const isMobile = effectiveMode === 'mobile';

  return (
    <div className="flex flex-col gap-12">
      {/* Intro */}
      <section className="flex flex-col gap-5 pt-2">
        <h1
          className={`font-display font-bold tracking-[-0.03em] text-[#F4F4F5] ${
            isMobile ? 'text-3xl' : 'text-[clamp(2.25rem,3.6vw,3rem)]'
          }`}
        >
          {content.about.title}
        </h1>
        <div className="flex flex-col gap-4 max-w-2xl">
          {content.about.paragraphs.map((p, i) => (
            <p key={i} className="text-[15px] leading-[1.7] text-[#A1A1AA]">
              {p}
            </p>
          ))}
        </div>

        <div className="flex items-center gap-5 pt-2">
          <div className="flex items-center gap-2 text-sm text-[#A1A1AA] shrink-0">
            <MapPin className="w-4 h-4 text-[#4BE8A1]" />
            <span>{content.hero.location}</span>
          </div>
          {!isMobile && <div className="dotted-line-x flex-1" aria-hidden="true" />}
        </div>
      </section>

      {/* Education Timeline with Consistent School Logos */}
      <section className="flex flex-col gap-6">
        <h2 className="font-display text-xl font-semibold text-[#F4F4F5] tracking-tight">
          {content.about.educationTitle}
        </h2>

        <div className="flex flex-col">
          {content.education.map((edu, index) => (
            <div key={edu.id} className="flex flex-col">
              <div className="group flex flex-col sm:flex-row sm:items-start gap-4 p-5 rounded-2xl bg-[#141414] border border-[#222222] hover:border-[#343434] transition-colors">
                <LogoPlate
                  logoKey={edu.logoKey}
                  alt={edu.institution}
                  size="lg"
                />
                <div className="flex flex-col gap-1.5 min-w-0 flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                    <h3 className="font-display text-base font-semibold text-[#F4F4F5]">
                      {edu.degree}
                    </h3>
                    <span className="font-mono-tech text-xs text-[#4BE8A1] whitespace-nowrap">
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-sm text-[#A1A1AA]">
                    {edu.institution}
                    <span className="mx-2 text-[#3F3F46]">·</span>
                    <span className="text-[#7C7C85]">{edu.location}</span>
                  </p>
                  {edu.note && (
                    <p className="text-sm text-[#8A8A93] leading-relaxed pt-1">
                      {edu.note}
                    </p>
                  )}
                </div>
              </div>
              {index < content.education.length - 1 && (
                <div className="pl-12 py-1" aria-hidden="true">
                  <div className="dotted-line-y h-5" />
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <div className="dotted-line-x w-full" aria-hidden="true" />

      {/* Experience Timeline with Consistent Samsung Logo */}
      <section className="flex flex-col gap-6">
        <h2 className="font-display text-xl font-semibold text-[#F4F4F5] tracking-tight">
          {content.about.experienceTitle}
        </h2>

        <div className="flex flex-col">
          {content.experiences.map((exp, index) => (
            <div key={exp.id} className="flex flex-col">
              <div className="group flex flex-col sm:flex-row sm:items-start gap-4 p-5 rounded-2xl bg-[#141414] border border-[#222222] hover:border-[#343434] transition-colors">
                <LogoPlate
                  logoKey={exp.logoKey}
                  alt={exp.organization}
                  size="lg"
                />
                <div className="flex flex-col gap-2 min-w-0 flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                    <h3 className="font-display text-base font-semibold text-[#F4F4F5]">
                      {exp.role}
                    </h3>
                    <span className="font-mono-tech text-xs text-[#4BE8A1] whitespace-nowrap">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-sm text-[#A1A1AA]">
                    {exp.organization}
                    {exp.duration && (
                      <>
                        <span className="mx-2 text-[#3F3F46]">·</span>
                        <span className="text-[#8A8A93]">{exp.duration}</span>
                      </>
                    )}
                    <span className="mx-2 text-[#3F3F46]">·</span>
                    <span className="text-[#7C7C85]">{exp.location}</span>
                  </p>
                  <ul className="flex flex-col gap-1.5 pt-1 text-sm text-[#8A8A93] leading-relaxed list-disc pl-4 marker:text-[#4BE8A1]/70">
                    {exp.summary.map((line, i) => (
                      <li key={i}>{line}</li>
                    ))}
                  </ul>
                </div>
              </div>
              {index < content.experiences.length - 1 && (
                <div className="pl-12 py-1" aria-hidden="true">
                  <div className="dotted-line-y h-5" />
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <div className="dotted-line-x w-full" aria-hidden="true" />

      {/* Languages & Research Interests */}
      <section className={`grid gap-6 ${isMobile ? 'grid-cols-1' : 'grid-cols-2'}`}>
        <div className="p-5 rounded-2xl bg-[#141414] border border-[#222222] flex flex-col gap-4">
          <h2 className="font-display text-lg font-semibold text-[#F4F4F5]">
            {content.about.languagesTitle}
          </h2>
          <div className="flex flex-col gap-4">
            {content.languages.map((lang) => (
              <div key={lang.id} className="flex flex-col gap-1.5">
                <div className="flex items-baseline justify-between gap-2 text-sm">
                  <span className="font-medium text-[#F4F4F5]">{lang.name}</span>
                  <span className="text-xs text-[#4BE8A1]">{lang.level}</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-[#222222] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#4BE8A1]"
                    style={{ width: `${lang.percent}%` }}
                  />
                </div>
                <span className="font-mono-tech text-[11px] text-[#7C7C85]">
                  {lang.credential}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-[#141414] border border-[#222222] flex flex-col gap-4">
          <h2 className="font-display text-lg font-semibold text-[#F4F4F5]">
            {content.about.researchTitle}
          </h2>
          <ul className="flex flex-col divide-y divide-[#222222]">
            {content.researchInterests.map((interest, idx) => (
              <li
                key={interest}
                className="py-3 first:pt-1 last:pb-1 flex items-center gap-3 text-sm text-[#D4D4D8]"
              >
                <span className="font-mono-tech text-xs text-[#4BE8A1]">
                  0{idx + 1}
                </span>
                <span>{interest}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Stack summary row */}
      <section className="flex flex-col gap-4">
        <h2 className="font-display text-xl font-semibold text-[#F4F4F5]">
          {content.about.stackTitle}
        </h2>
        <p className="text-[15px] leading-[1.7] text-[#A1A1AA] max-w-2xl">
          {content.about.stackSummary}
        </p>
        <div className="flex items-center gap-5 pt-2">
          {!isMobile && <div className="dotted-line-x flex-1" aria-hidden="true" />}
          <button
            type="button"
            onClick={() => onNavigate('stack')}
            className="flex items-center gap-2 px-4 py-2 rounded-xl border border-[#2C2C2C] text-[#F4F4F5] hover:border-[#4BE8A1] hover:text-[#4BE8A1] text-xs font-medium transition-colors whitespace-nowrap cursor-pointer"
          >
            <span>{content.actions.viewAllStack}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      {/* CV Download Section */}
      <section className="p-6 rounded-2xl bg-[#141414] border border-[#242424] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-xl bg-[#072C1D] border border-[#0E4A31] flex items-center justify-center shrink-0">
            <FileText className="w-5 h-5 text-[#4BE8A1]" />
          </div>
          <div>
            <h2 className="font-display text-base font-semibold text-[#F4F4F5]">
              {content.about.cvSectionTitle}
            </h2>
            <p className="text-sm text-[#8A8A93] mt-0.5">
              {content.about.cvSectionDesc}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2.5 shrink-0 flex-wrap">
          <button
            type="button"
            onClick={onOpenCvPreview}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#2E2E2E] text-[#E4E4E7] hover:border-[#4BE8A1] hover:text-[#4BE8A1] text-xs font-medium transition-colors whitespace-nowrap cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{content.actions.previewCv}</span>
          </button>
          <button
            type="button"
            onClick={onDownloadCv}
            disabled={isDownloadingCv}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#4BE8A1] text-[#071A11] text-xs font-semibold hover:bg-[#62EEAF] transition-colors whitespace-nowrap cursor-pointer disabled:opacity-70"
          >
            {isDownloadingCv ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Download className="w-3.5 h-3.5" />
            )}
            <span>{content.actions.downloadCv}</span>
          </button>
        </div>
      </section>
    </div>
  );
}
