import type { PortfolioContent, ViewMode } from '../../data/portfolioData';

interface StackViewProps {
  content: PortfolioContent;
  effectiveMode: ViewMode;
}

export function StackView({ content, effectiveMode }: StackViewProps) {
  const isMobile = effectiveMode === 'mobile';
  const coreItems = content.stackList.filter((i) => i.group === 'core');
  const domainItems = content.stackList.filter((i) => i.group === 'domain');

  return (
    <div className="flex flex-col gap-12">
      <section className="flex flex-col gap-4 pt-2">
        <h1
          className={`font-display font-bold tracking-[-0.03em] text-[#F4F4F5] ${
            isMobile ? 'text-3xl' : 'text-[clamp(2.25rem,3.6vw,3rem)]'
          }`}
        >
          {content.stack.title}
        </h1>
        <p className="text-[15px] leading-[1.7] text-[#A1A1AA] max-w-2xl">
          {content.stack.subtitle}
        </p>
      </section>

      {/* Core Toolbox Cards — exact dotted vertical divider pattern from reference */}
      <section className="flex flex-col gap-5">
        <h2 className="font-display text-lg font-semibold text-[#F4F4F5]">
          {content.stack.coreHeading}
        </h2>

        <div className="flex flex-col gap-4">
          {coreItems.map((item) => (
            <div
              key={item.id}
              className="p-6 rounded-2xl bg-[#141414] border border-[#222222] hover:border-[#343434] transition-colors flex flex-col gap-4"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#1D1D1D] border border-[#2D2D2D] flex items-center justify-center shrink-0">
                  <span className="font-mono-tech text-xs font-semibold text-[#4BE8A1]">
                    {item.symbol}
                  </span>
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-base font-semibold text-[#F4F4F5]">
                    {item.name}
                  </h3>
                  <p className="text-xs text-[#7C7C85]">{item.category}</p>
                </div>
              </div>

              <div className="flex gap-5 pl-6">
                <div className="dotted-line-y shrink-0" aria-hidden="true" />
                <p className="text-sm leading-[1.7] text-[#A1A1AA] py-0.5">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Energy & Research Focus Cards */}
      <section className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <h2 className="font-display text-lg font-semibold text-[#F4F4F5]">
            {content.stack.researchHeading}
          </h2>
          <p className="text-sm text-[#8A8A93] max-w-2xl">
            {content.stack.researchIntro}
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {domainItems.map((item) => (
            <div
              key={item.id}
              className="p-6 rounded-2xl bg-[#141414] border border-[#222222] hover:border-[#343434] transition-colors flex flex-col gap-4"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#072C1D] border border-[#0E4A31] flex items-center justify-center shrink-0">
                  <span className="font-mono-tech text-xs font-semibold text-[#4BE8A1]">
                    {item.symbol}
                  </span>
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-base font-semibold text-[#F4F4F5]">
                    {item.name}
                  </h3>
                  <p className="text-xs text-[#7C7C85]">{item.category}</p>
                </div>
              </div>

              <div className="flex gap-5 pl-6">
                <div className="dotted-line-y shrink-0" aria-hidden="true" />
                <p className="text-sm leading-[1.7] text-[#A1A1AA] py-0.5">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Languages */}
      <section className="flex flex-col gap-5">
        <h2 className="font-display text-lg font-semibold text-[#F4F4F5]">
          {content.stack.languagesHeading}
        </h2>
        <div
          className={`grid gap-4 ${isMobile ? 'grid-cols-1' : 'grid-cols-3'}`}
        >
          {content.languages.map((lang) => (
            <div
              key={lang.id}
              className="p-5 rounded-2xl bg-[#141414] border border-[#222222] flex flex-col gap-3"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-display text-sm font-semibold text-[#F4F4F5]">
                  {lang.name}
                </h3>
                <span className="text-xs font-medium text-[#4BE8A1]">
                  {lang.level}
                </span>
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
      </section>
    </div>
  );
}
