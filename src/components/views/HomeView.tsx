import { useState } from 'react';
import { MapPin, ArrowRight, Download, Eye, FileText, Loader2 } from 'lucide-react';
import {
  ASSETS,
  type PageId,
  type PortfolioContent,
  type ViewMode,
} from '../../data/portfolioData';
import { LogoPlate } from '../LogoPlate';
import { ProjectVisual } from '../ProjectVisuals';

interface HomeViewProps {
  content: PortfolioContent;
  effectiveMode: ViewMode;
  onNavigate: (page: PageId) => void;
  onSelectProject: (projectId: string) => void;
  onOpenCvPreview: () => void;
  onDownloadCv: () => void;
  isDownloadingCv: boolean;
}

export function HomeView({
  content,
  effectiveMode,
  onNavigate,
  onSelectProject,
  onOpenCvPreview,
  onDownloadCv,
  isDownloadingCv,
}: HomeViewProps) {
  const [portraitError, setPortraitError] = useState(false);
  const isMobile = effectiveMode === 'mobile';
  const isTablet = effectiveMode === 'tablet';

  const featuredProjects = content.projectsList.slice(0, 2);
  const previewStack = content.stackList.slice(0, 3);

  return (
    <div className="flex flex-col gap-14">
      {/* Hero Section */}
      <section className="flex flex-col gap-6 pt-2">
        {/* Show B&W portrait prominently in mobile mode */}
        {isMobile && (
          <div className="flex items-center gap-4 pb-2">
            <div className="w-20 h-20 rounded-2xl overflow-hidden bg-[#141414] border border-[#262626] shrink-0">
              {!portraitError ? (
                <img
                  src={ASSETS.portrait}
                  alt="Junhee Lee black and white portrait"
                  referrerPolicy="no-referrer"
                  onError={() => setPortraitError(true)}
                  className="w-full h-full object-cover object-[50%_28%] portrait-bw"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center font-display font-bold text-xl text-zinc-400">
                  JL
                </div>
              )}
            </div>
            <div className="flex flex-col gap-2 min-w-0">
              <div className="w-fit rounded-full bg-[#072C1D] border border-[#0E4A31] px-2.5 py-1 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4BE8A1]" aria-hidden="true" />
                <span className="text-[11px] font-medium text-[#4BE8A1] whitespace-nowrap">
                  {content.statusBadge}
                </span>
              </div>
              <p className="text-xs text-[#A1A1AA]">{content.hero.roleLine}</p>
            </div>
          </div>
        )}

        <div className="flex flex-col gap-4">
          {!isMobile && (
            <p className="text-xs font-medium tracking-wide text-[#4BE8A1]">
              {content.hero.roleLine}
            </p>
          )}
          <h1
            className={`font-display font-bold tracking-[-0.03em] leading-[1.1] text-[#F4F4F5] text-balance ${
              isMobile
                ? 'text-3xl'
                : isTablet
                  ? 'text-4xl'
                  : 'text-[clamp(2.5rem,4vw,3.5rem)]'
            }`}
          >
            {content.hero.greeting}
          </h1>
          <p className="text-[15px] leading-[1.7] text-[#A1A1AA] max-w-2xl">
            {content.hero.bio}
          </p>
        </div>

        {/* Location + dotted divider + CTA matching reference */}
        <div
          className={`flex ${
            isMobile ? 'flex-col items-start gap-4' : 'items-center gap-5'
          } pt-2`}
        >
          <div className="flex items-center gap-2 text-sm text-[#A1A1AA] shrink-0">
            <MapPin className="w-4 h-4 text-[#4BE8A1] shrink-0" />
            <span className="whitespace-nowrap">{content.hero.location}</span>
          </div>

          {!isMobile && <div className="dotted-line-x flex-1" aria-hidden="true" />}

          <div className="flex items-center gap-2.5 shrink-0 flex-wrap">
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-transparent border border-[#2C2C2C] text-[#F4F4F5] hover:border-[#4BE8A1] hover:text-[#4BE8A1] text-xs font-medium transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>{content.actions.moreAboutMe}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* Selected Engineering Work (2-col grid matching Recent Projects) */}
      <section className="flex flex-col gap-6">
        <h2 className="font-display text-xl font-semibold text-[#F4F4F5] tracking-tight">
          {content.homeSections.recentProjects}
        </h2>

        <div
          className={`grid gap-6 ${isMobile ? 'grid-cols-1' : 'grid-cols-2'}`}
        >
          {featuredProjects.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project.id)}
              className="group flex flex-col gap-3.5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4BE8A1] rounded-2xl"
            >
              <div className="transition-transform duration-200 group-hover:-translate-y-0.5">
                <ProjectVisual type={project.visualType} />
              </div>
              <div className="flex flex-col gap-1 px-0.5">
                <div className="flex items-center gap-2 text-[11px] font-medium text-[#4BE8A1] tracking-wide">
                  <span>{project.tag}</span>
                  <span aria-hidden="true" className="text-[#3F3F46]">
                    ·
                  </span>
                  <span className="text-[#7C7C85] font-mono-tech">
                    {project.duration}
                  </span>
                </div>
                <h3 className="font-display text-base font-semibold text-[#F4F4F5] group-hover:text-[#4BE8A1] transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-[#8A8A93] leading-relaxed line-clamp-2">
                  {project.shortDesc}
                </p>
              </div>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-5 pt-2">
          {!isMobile && <div className="dotted-line-x flex-1" aria-hidden="true" />}
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="flex items-center gap-2 px-4 py-2 rounded-xl border border-[#2C2C2C] text-[#F4F4F5] hover:border-[#4BE8A1] hover:text-[#4BE8A1] text-xs font-medium transition-colors whitespace-nowrap cursor-pointer"
          >
            <span>{content.actions.viewAllProjects}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      {/* Experience & Education Institutional Logo Cards */}
      <section className="flex flex-col gap-6">
        <h2 className="font-display text-xl font-semibold text-[#F4F4F5] tracking-tight">
          {content.homeSections.careerHighlights}
        </h2>

        <div className={`grid gap-4 ${isMobile ? 'grid-cols-1' : 'grid-cols-2'}`}>
          {/* Samsung Experience Highlights */}
          <div className="flex flex-col gap-4 p-5 rounded-2xl bg-[#141414] border border-[#222222]">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-medium text-[#4BE8A1]">
                {content.homeSections.experienceTitle}
              </span>
              <span className="font-mono-tech text-[11px] text-[#7C7C85]">
                2018 – 2025
              </span>
            </div>

            <div className="flex flex-col gap-4">
              {content.experiences.map((exp) => (
                <div key={exp.id} className="group flex items-start gap-3.5">
                  <LogoPlate
                    logoKey={exp.logoKey}
                    alt={exp.organization}
                    size="sm"
                  />
                  <div className="min-w-0 flex flex-col gap-0.5">
                    <h3 className="text-sm font-semibold text-[#F4F4F5] leading-snug">
                      {exp.role}
                    </h3>
                    <p className="text-xs text-[#A1A1AA]">{exp.organization}</p>
                    <p className="font-mono-tech text-[11px] text-[#7C7C85]">
                      {exp.period}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education Institutions */}
          <div className="flex flex-col gap-4 p-5 rounded-2xl bg-[#141414] border border-[#222222]">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-medium text-[#4BE8A1]">
                {content.homeSections.educationTitle}
              </span>
              <span className="font-mono-tech text-[11px] text-[#7C7C85]">
                2013 – Present
              </span>
            </div>

            <div className="flex flex-col gap-3.5">
              {content.education.map((edu) => (
                <div key={edu.id} className="group flex items-start gap-3.5">
                  <LogoPlate
                    logoKey={edu.logoKey}
                    alt={edu.institution}
                    size="sm"
                  />
                  <div className="min-w-0 flex flex-col gap-0.5">
                    <h3 className="text-sm font-semibold text-[#F4F4F5] leading-snug">
                      {edu.institution}
                    </h3>
                    <p className="text-xs text-[#A1A1AA]">{edu.degree}</p>
                    <p className="font-mono-tech text-[11px] text-[#7C7C85]">
                      {edu.period}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="dotted-line-x w-full" aria-hidden="true" />

      {/* Stack Preview (3-column cards matching reference) */}
      <section className="flex flex-col gap-6">
        <h2 className="font-display text-xl font-semibold text-[#F4F4F5] tracking-tight">
          {content.homeSections.stackTitle}
        </h2>

        <div
          className={`grid gap-4 ${
            isMobile ? 'grid-cols-1' : isTablet ? 'grid-cols-2' : 'grid-cols-3'
          }`}
        >
          {previewStack.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate('stack')}
              className="group flex items-center gap-3.5 p-4 rounded-2xl bg-[#141414] border border-[#222222] hover:border-[#3A3A3A] transition-colors text-left cursor-pointer"
            >
              <div className="w-11 h-11 rounded-xl bg-[#1D1D1D] border border-[#2D2D2D] flex items-center justify-center shrink-0">
                <span className="font-mono-tech text-xs font-semibold text-[#4BE8A1]">
                  {item.symbol}
                </span>
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-[#F4F4F5] truncate group-hover:text-[#4BE8A1] transition-colors">
                  {item.name}
                </h3>
                <p className="text-xs text-[#7C7C85] truncate">{item.category}</p>
              </div>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-5 pt-1">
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

      {/* Dedicated CV Download Banner */}
      <section className="p-6 rounded-2xl bg-[#141414] border border-[#242424] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="flex items-start gap-4 min-w-0">
          <div className="w-11 h-11 rounded-xl bg-[#072C1D] border border-[#0E4A31] flex items-center justify-center shrink-0">
            <FileText className="w-5 h-5 text-[#4BE8A1]" />
          </div>
          <div className="flex flex-col gap-1 min-w-0">
            <h2 className="font-display text-base font-semibold text-[#F4F4F5]">
              {content.homeSections.cvBannerTitle}
            </h2>
            <p className="text-xs sm:text-sm text-[#8A8A93] leading-relaxed">
              {content.homeSections.cvBannerSubtitle}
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
