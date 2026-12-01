import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check, CircleAlert, LockKeyhole, Network, Server } from 'lucide-react';

type SolutionCard = {
  title: string;
  description?: string;
  items?: string[];
};

type SolutionSection = {
  id?: string;
  title: string;
  description?: string;
  cards?: SolutionCard[];
  items?: string[];
  note?: string;
  layout?: 'feature' | 'problem' | 'comparison' | 'steps' | 'metrics' | 'catalog';
};

type RelatedSolution = {
  title: string;
  href: string;
};

function CardContent({ card, feature, problem }: { card: SolutionCard; feature: boolean; problem: boolean }) {
  return (
    <>
      <h3 className="text-xl font-bold leading-snug text-slate-950">{card.title}</h3>
      {card.description && (
        <p className="mt-3 leading-7 text-slate-600">{card.description}</p>
      )}
      {card.items && (
        <ul className={`mt-5 grid gap-3 ${feature ? 'sm:grid-cols-2' : ''}`}>
          {card.items.map((item) => (
            <li key={item} className={`flex items-start gap-3 text-sm leading-6 text-slate-600 ${feature && item.length > 100 ? 'sm:col-span-2' : ''}`}>
              {problem
                ? <CircleAlert size={17} className="mt-1 shrink-0 text-orange-600" aria-hidden="true" />
                : <Check size={17} className="mt-1 shrink-0 text-orange-600" aria-hidden="true" />}
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

function SectionContent({ section, index }: { section: SolutionSection; index: number }) {
  const cards = section.cards ?? [];
  const feature = section.layout === 'feature' || section.layout === 'problem';
  const comparison = section.layout === 'comparison';
  const steps = section.layout === 'steps';
  const metrics = section.layout === 'metrics';
  const catalog = section.layout === 'catalog';
  const columns = cards.length === 2 || cards.length === 4
    ? 'md:grid-cols-2'
    : 'md:grid-cols-2 lg:grid-cols-3';

  return (
    <section
      id={section.id}
      className={`scroll-mt-24 ${index % 2 === 1 ? 'bg-orange-50/60' : 'bg-white'}`}
    >
      <div className={`mx-auto max-w-7xl px-6 py-16 md:py-24 lg:px-12 ${feature ? 'lg:grid lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16' : ''}`}>
        <div className={feature ? 'mb-8 lg:sticky lg:top-28 lg:mb-0' : 'mb-10 max-w-3xl'}>
          <div className="mb-5 h-1 w-12 rounded-full bg-orange-500" aria-hidden="true" />
          <h2 className="text-3xl font-bold tracking-tight text-slate-950 md:text-4xl">{section.title}</h2>
          {section.description && (
            <p className="mt-5 text-base leading-7 text-slate-600 md:text-lg md:leading-8">{section.description}</p>
          )}
          {feature && section.note && (
            <p className="mt-7 border-l-2 border-orange-500 pl-5 font-medium leading-7 text-slate-800">{section.note}</p>
          )}
        </div>

        <div>
          {cards.length > 0 && (
            <div className={`grid ${catalog ? 'gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200' : 'gap-4'} ${feature ? '' : columns}`}>
              {cards.map((card, cardIndex) => (
                <article
                  key={card.title}
                  className={`relative overflow-hidden rounded-2xl p-6 md:p-8 ${
                    catalog
                      ? 'rounded-none bg-white'
                      : metrics
                      ? 'border border-orange-100 bg-white'
                      : comparison && cardIndex === 1
                        ? 'border border-orange-200 bg-orange-50'
                        : steps
                          ? 'border border-orange-100 border-t-4 border-t-orange-500 bg-white shadow-sm'
                        : 'border border-slate-200 bg-white shadow-sm'
                  }`}
                >
                  {metrics ? (
                    <>
                      <p className="text-sm font-semibold text-slate-600">{card.title}</p>
                      {card.description && <p className="mt-4 text-4xl font-bold tracking-tight text-orange-600">{card.description}</p>}
                    </>
                  ) : (
                    <>
                      {(steps || comparison) && (
                        <div className={`mb-6 flex h-11 w-11 items-center justify-center rounded-xl ${
                          comparison && cardIndex === 0 ? 'bg-slate-100 text-slate-600' : 'bg-orange-100 text-orange-700'
                        }`} aria-hidden="true">
                          {comparison ? (cardIndex === 0 ? <CircleAlert size={22} /> : <Check size={22} />) : <ArrowRight size={21} />}
                        </div>
                      )}
                      <CardContent card={card} feature={feature} problem={section.layout === 'problem' || (comparison && cardIndex === 0)} />
                    </>
                  )}
                </article>
              ))}
            </div>
          )}
          {section.items && (
            <ul className="grid gap-3 sm:grid-cols-2">
              {section.items.map((item) => (
                <li key={item} className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-5 leading-7 text-slate-700">
                  <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-orange-100 text-orange-700">
                    <Check size={15} aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          )}
          {!feature && section.note && (
            <p className="mt-6 border-l-2 border-orange-400 pl-4 text-sm leading-6 text-slate-600">{section.note}</p>
          )}
        </div>
      </div>
    </section>
  );
}

export default function SourceSolutionLayout({
  language,
  category,
  imageSrc,
  imageAlt,
  brandSrc,
  brandAlt,
  title,
  description,
  primaryAction,
  secondaryAction,
  stats,
  sections,
  related,
  closingTitle,
  closingText,
  closingAction,
}: {
  language: string;
  category: string;
  imageSrc?: string;
  imageAlt?: string;
  brandSrc?: string;
  brandAlt?: string;
  title: string;
  description: string;
  primaryAction: string;
  secondaryAction?: { label: string; href: string };
  stats: { value: string; label: string }[];
  sections: SolutionSection[];
  related: RelatedSolution[];
  closingTitle: string;
  closingText: string;
  closingAction: string;
}) {
  return (
    <main className="bg-white text-slate-900">
      <section className="overflow-hidden bg-slate-950 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 md:py-20 lg:grid-cols-[1.05fr_.95fr] lg:px-12 lg:py-24">
          <div>
            {brandSrc && brandAlt && (
              <Image src={brandSrc} alt={brandAlt} width={320} height={110} className="mb-7 h-14 w-auto object-contain object-left" priority />
            )}
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-orange-400">{category}</p>
            <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight md:text-5xl xl:text-6xl">{title}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">{description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={`/${language}/contact`} className="inline-flex items-center gap-2 rounded-full bg-orange-600 px-6 py-3.5 font-semibold text-white transition hover:bg-orange-500">
                {primaryAction} <ArrowRight size={18} />
              </Link>
              {secondaryAction && (
                <a href={secondaryAction.href} className="inline-flex items-center rounded-full border border-white/30 px-6 py-3.5 font-semibold text-white transition hover:border-white">
                  {secondaryAction.label}
                </a>
              )}
            </div>
            <div className="mt-10 grid grid-cols-3 gap-3 border-t border-white/15 pt-6">
              {stats.map((stat) => (
                <div key={stat.value + stat.label}>
                  <p className="text-lg font-bold text-orange-400 md:text-xl">{stat.value}</p>
                  <p className="mt-1 text-xs leading-5 text-slate-400 md:text-sm">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative flex min-h-64 items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-orange-500/20 via-slate-800 to-slate-900 p-6 sm:min-h-80 md:p-10">
            {imageSrc && imageAlt ? (
              <Image src={imageSrc} alt={imageAlt} width={900} height={700} className="relative z-10 max-h-[28rem] w-full rounded-2xl object-contain shadow-2xl" priority unoptimized={imageSrc.endsWith('.gif')} />
            ) : (
              <div className="relative flex w-full max-w-sm items-center justify-between text-orange-300" aria-hidden="true">
                <Server size={42} strokeWidth={1.4} />
                <div className="h-px flex-1 bg-gradient-to-r from-orange-400/30 to-orange-400" />
                <span className="flex h-24 w-24 items-center justify-center rounded-3xl border border-orange-300/30 bg-orange-500/10 shadow-[0_0_70px_rgba(249,115,22,0.2)]">
                  <LockKeyhole size={44} strokeWidth={1.4} />
                </span>
                <div className="h-px flex-1 bg-gradient-to-r from-orange-400 to-orange-400/30" />
                <Network size={42} strokeWidth={1.4} />
              </div>
            )}
          </div>
        </div>
      </section>

      {sections.map((section, index) => <SectionContent key={section.title} section={section} index={index} />)}

      <section className="bg-slate-950 px-6 py-16 text-white md:py-20">
        <div className="mx-auto max-w-7xl lg:px-6">
          <div className="mb-5 h-1 w-12 rounded-full bg-orange-500" aria-hidden="true" />
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Works well with</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {related.map((item) => (
              <Link key={item.href} href={`/${language}${item.href}`} className="group flex items-center justify-between gap-4 rounded-2xl border border-white/15 bg-white/5 p-6 transition hover:border-orange-400/60 hover:bg-white/10">
                <span className="font-semibold">{item.title}</span>
                <ArrowRight size={19} className="shrink-0 text-orange-400 transition group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-orange-600 px-6 py-16 text-white md:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-7 md:flex-row md:items-center lg:px-6">
          <div>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">{closingTitle}</h2>
            <p className="mt-3 text-orange-50">{closingText}</p>
          </div>
          <Link href={`/${language}/contact`} className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3.5 font-semibold text-orange-700 transition hover:bg-orange-50">
            {closingAction} <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
