import { useState } from 'react';
import { ArrowLeft, ArrowRight, Building2, Calendar, Cpu } from 'lucide-react';
import type {
  PortfolioContent,
  ProjectCategory,
  ViewMode,
} from '../../data/portfolioData';
import { LogoPlate } from '../LogoPlate';
import { ProjectVisual } from '../ProjectVisuals';

interface ProjectsViewProps {
  content: PortfolioContent;
  effectiveMode: ViewMode;
  selectedProjectId: string | null;
  onSelectProject: (id: string | null) => void;
}

const CATEGORIES: ProjectCategory[] = ['all', 'verification', 'design', 'energy'];

export function ProjectsView({
  content,
  effectiveMode,
  selectedProjectId,
  onSelectProject,
}: ProjectsViewProps) {
  const [filter, setFilter] = useState<ProjectCategory>('all');
  const isMobile = effectiveMode === 'mobile';

  const selectedProject = selectedProjectId
    ? content.projectsList.find((p) => p.id === selectedProjectId) ?? null
    : null;

  // Detail View (inspired by screencapture-roco-framer-website-projects-serve.png)
  if (selectedProject) {
    const others = content.projectsList
      .filter((p) => p.id !== selectedProject.id)
      .slice(0, 2);

    return (
      <div className="flex flex-col gap-10">
        {/* Top Back Navigation */}
        <div className="flex items-center gap-4 pt-2">
          <button
            type="button"
            onClick={() => onSelectProject(null)}
            className="flex items-center gap-2 text-xs font-medium text-[#A1A1AA] hover:text-[#4BE8A1] transition-colors whitespace-nowrap cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{content.actions.backToProjects}</span>
          </button>
          {!isMobile && <div className="dotted-line-x flex-1" aria-hidden="true" />}
          <LogoPlate
            logoKey={selectedProject.logoKey}
            alt={selectedProject.organization}
            size="sm"
          />
        </div>

        {/* Title & Metadata Row */}
        <div className="flex flex-col gap-5">
          <h1
            className={`font-display font-bold tracking-[-0.03em] leading-[1.12] text-[#F4F4F5] text-balance ${
              isMobile ? 'text-2xl' : 'text-[clamp(2rem,3.4vw,2.75rem)]'
            }`}
          >
            {selectedProject.title}
          </h1>

          <div
            className={`flex ${
              isMobile ? 'flex-col gap-2' : 'items-center gap-4'
            } text-xs text-[#A1A1AA]`}
          >
            <span className="flex items-center gap-2 whitespace-nowrap">
              <Building2 className="w-3.5 h-3.5 text-[#4BE8A1]" />
              <span>{selectedProject.organization}</span>
            </span>
            {!isMobile && <div className="dotted-line-x flex-1" aria-hidden="true" />}
            <span className="flex items-center gap-2 font-mono-tech whitespace-nowrap">
              <Calendar className="w-3.5 h-3.5 text-[#4BE8A1]" />
              <span>{selectedProject.duration}</span>
            </span>
            {!isMobile && <div className="dotted-line-x flex-1" aria-hidden="true" />}
            <span className="flex items-center gap-2 whitespace-nowrap">
              <Cpu className="w-3.5 h-3.5 text-[#4BE8A1]" />
              <span>{selectedProject.tag}</span>
            </span>
          </div>
        </div>

        {/* Main Diagram */}
        <ProjectVisual type={selectedProject.visualType} large />

        {/* Structured Writeup */}
        <div className="flex flex-col gap-8 max-w-3xl">
          <div className="flex flex-col gap-4">
            {selectedProject.overview.map((paragraph, i) => (
              <p key={i} className="text-[15px] leading-[1.75] text-[#A1A1AA]">
                {paragraph}
              </p>
            ))}
          </div>

          {selectedProject.sections.map((section) => (
            <div key={section.heading} className="flex flex-col gap-2">
              <h2 className="font-display text-lg font-semibold text-[#F4F4F5]">
                {section.heading}
              </h2>
              <p className="text-[15px] leading-[1.75] text-[#A1A1AA]">
                {section.body}
              </p>
            </div>
          ))}

          {/* Clean unboxed tools line (zero-pill discipline) */}
          <div className="pt-4 border-t border-[#1F1F1F] flex flex-col gap-2">
            <span className="text-xs font-medium text-[#7C7C85]">
              {content.projects.metaLabels.tools}
            </span>
            <p className="font-mono-tech text-xs text-[#4BE8A1] leading-relaxed">
              {selectedProject.tools.join('  ·  ')}
            </p>
          </div>
        </div>

        {/* Bottom Back Row */}
        <div className="flex items-center gap-5 pt-2">
          <button
            type="button"
            onClick={() => onSelectProject(null)}
            className="flex items-center gap-2 text-xs font-medium text-[#A1A1AA] hover:text-[#4BE8A1] transition-colors whitespace-nowrap cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{content.actions.backToProjects}</span>
          </button>
          {!isMobile && <div className="dotted-line-x flex-1" aria-hidden="true" />}
        </div>

        {/* Other Projects */}
        <div className="flex flex-col gap-6 pt-4">
          <h2 className="font-display text-xl font-semibold text-[#F4F4F5]">
            {content.projects.otherProjects}
          </h2>
          <div className={`grid gap-6 ${isMobile ? 'grid-cols-1' : 'grid-cols-2'}`}>
            {others.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectProject(item.id)}
                className="group flex flex-col gap-3 text-left cursor-pointer"
              >
                <ProjectVisual type={item.visualType} />
                <div className="flex flex-col gap-1 px-0.5">
                  <span className="text-[11px] font-medium text-[#4BE8A1]">
                    {item.tag}
                  </span>
                  <h3 className="font-display text-base font-semibold text-[#F4F4F5] group-hover:text-[#4BE8A1] transition-colors">
                    {item.title}
                  </h3>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Projects Index Grid View
  const filteredProjects =
    filter === 'all'
      ? content.projectsList
      : content.projectsList.filter((p) => p.category === filter);

  return (
    <div className="flex flex-col gap-10">
      <section className="flex flex-col gap-4 pt-2">
        <h1
          className={`font-display font-bold tracking-[-0.03em] text-[#F4F4F5] text-balance ${
            isMobile ? 'text-3xl' : 'text-[clamp(2.25rem,3.6vw,3rem)]'
          }`}
        >
          {content.projects.title}
        </h1>
        <p className="text-[15px] leading-[1.7] text-[#A1A1AA] max-w-2xl">
          {content.projects.subtitle}
        </p>

        {/* Functional Filter Tabs */}
        <div
          role="tablist"
          aria-label="Project categories"
          className="flex items-center gap-1 p-1 rounded-xl bg-[#121212] border border-[#222222] w-fit flex-wrap mt-2"
        >
          {CATEGORIES.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[#222222] text-[#4BE8A1]'
                    : 'text-[#8A8A93] hover:text-[#F4F4F5]'
                }`}
              >
                {content.projects.filters[cat]}
              </button>
            );
          })}
        </div>
      </section>

      <div className={`grid gap-7 ${isMobile ? 'grid-cols-1' : 'grid-cols-2'}`}>
        {filteredProjects.map((project) => (
          <button
            key={project.id}
            type="button"
            onClick={() => onSelectProject(project.id)}
            className="group flex flex-col gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4BE8A1] rounded-2xl"
          >
            <div className="transition-transform duration-200 group-hover:-translate-y-0.5">
              <ProjectVisual type={project.visualType} />
            </div>

            <div className="flex items-start justify-between gap-4 px-0.5">
              <div className="flex flex-col gap-1.5 min-w-0">
                <div className="flex items-center gap-2 text-[11px] font-medium">
                  <span className="text-[#4BE8A1]">{project.tag}</span>
                  <span aria-hidden="true" className="text-[#3F3F46]">
                    ·
                  </span>
                  <span className="font-mono-tech text-[#7C7C85]">
                    {project.duration}
                  </span>
                </div>
                <h2 className="font-display text-lg font-semibold text-[#F4F4F5] group-hover:text-[#4BE8A1] transition-colors leading-snug">
                  {project.title}
                </h2>
                <p className="text-sm text-[#8A8A93] leading-relaxed">
                  {project.shortDesc}
                </p>
                <div className="flex items-center gap-1.5 pt-1 text-xs font-medium text-[#A1A1AA] group-hover:text-[#4BE8A1] transition-colors">
                  <span>{project.organization}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
              <div className="hidden sm:block shrink-0 pt-1">
                <LogoPlate
                  logoKey={project.logoKey}
                  alt={project.organization}
                  size="sm"
                />
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
