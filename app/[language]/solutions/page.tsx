import Link from 'next/link';
import {
  ArrowRight,
  BrainCircuit,
  ContactRound,
  FileCheck2,
  LockKeyhole,
  Sparkles,
} from 'lucide-react';

const solutions = [
  {
    icon: BrainCircuit,
    description: 'Predict & optimize with AI',
    title: 'Domain Twin',
    tag: 'Versatile for multi-purpose AI applications',
    summary: 'Leverage AI to predict the future.',
    href: '/ai-prediction-optimization',
    featured: true,
  },
  {
    icon: FileCheck2,
    description: 'AI workflows for factories and sites',
    title: 'DocKITA® AI Workflow Management System',
    tag: 'Built for the shop floor · Smarter. Faster. Traceable.',
    summary: 'Your shop floor still runs on Excel, Word, PDF and paper checklists.',
    href: '/docKITA',
  },
  {
    icon: Sparkles,
    description: 'Custom AI agents & chatbots',
    title: 'AI Application Customization',
    tag: 'Automate. Personalize. Scale.',
    summary: 'Turn your vision into an intelligent reality.',
    href: '/ai-application-customize',
  },
  {
    icon: LockKeyhole,
    description: 'Remote access with no open ports',
    title: 'Cyber Security: Secure Port Access',
    tag: 'Secure. Simple. Smart.',
    summary: 'Astonishing convenience, unmatched security.',
    href: '/cyber-security',
  },
  {
    icon: ContactRound,
    description: 'Keep business contacts in your company',
    title: 'FIND: AI Business Card Management',
    tag: 'Contacts that stay with your organisation',
    summary:
      'FIND keeps the business cards your team receives in one place your organisation owns, so contacts stay even when people leave.',
    href: 'https://find.ashisuto-tech.com/',
  },
];

export default async function SolutionsPage({
  params,
}: {
  params: Promise<{ language: string }>;
}) {
  const { language } = await params;

  return (
    <main className="bg-white text-gray-900">
      <section className="bg-gradient-to-br from-orange-50 via-white to-amber-50">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28 lg:px-12">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-orange-600">
              Smarter. Faster. Traceable.
            </p>
            <h1 className="mt-4 text-5xl font-bold tracking-tight md:text-7xl">
              <span className="text-orange-600">Solutions</span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-gray-600">
              Five solutions, built around the problems customers actually face.
              Pick the area closest to your need.
            </p>
            <Link
              href={`/${language}/contact`}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-orange-600 px-6 py-3.5 font-semibold text-white transition hover:bg-orange-700"
            >
              Request a Demo <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:py-20 lg:px-12">
        <div className="grid gap-5 md:grid-cols-2">
          {solutions.map(({ icon: Icon, ...solution }) => {
            const href = solution.href.startsWith('http')
              ? solution.href
              : `/${language}${solution.href}`;

            return (
              <article
                key={solution.title}
                className={`group flex h-full flex-col rounded-3xl border p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg md:p-9 ${
                  solution.featured
                    ? 'border-orange-200 bg-orange-50/60 md:col-span-2'
                    : 'border-gray-200 bg-white'
                }`}
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-100 text-orange-600">
                  <Icon size={24} aria-hidden="true" />
                </span>
                <p className="mt-5 text-sm text-gray-500">{solution.description}</p>
                <h2 className="mt-2 text-xl font-bold leading-snug">{solution.title}</h2>
                <p className="mt-3 text-sm font-semibold text-orange-700">{solution.tag}</p>
                <p className="mt-4 flex-1 leading-7 text-gray-600">{solution.summary}</p>
                <Link
                  href={href}
                  className="mt-6 inline-flex items-center gap-2 font-semibold text-orange-600 transition group-hover:gap-3"
                  {...(solution.href.startsWith('http')
                    ? { target: '_blank', rel: 'noreferrer' }
                    : {})}
                >
                  Learn more <ArrowRight size={17} />
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-orange-50 px-6 py-14 md:py-16">
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-flex rounded-full border border-orange-200 bg-white px-4 py-2 text-sm font-semibold text-orange-700">
            Not sure where to start?
          </span>
          <h2 className="mt-5 text-3xl font-bold tracking-tight md:text-4xl">
            Tell us the <span className="text-orange-600">problem</span>
          </h2>
          <p className="mt-4 leading-7 text-gray-600">
            A specialist will recommend the best entry point and a pilot scope.
          </p>
          <Link
            href={`/${language}/contact`}
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-orange-600 px-6 py-3.5 font-semibold text-white transition hover:bg-orange-700"
          >
            Talk to a specialist <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <section className="bg-gray-950 px-6 py-14 text-center text-white md:py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold md:text-4xl">Ready to see it in action?</h2>
          <p className="mt-3 text-gray-300">Tell us what you want to automate.</p>
          <Link
            href={`/${language}/contact`}
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-orange-600 px-6 py-3.5 font-semibold text-white transition hover:bg-orange-500"
          >
            Request a Demo <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
