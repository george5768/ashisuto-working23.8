import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  Check,
  CircleX,
  Cpu,
  Gauge,
  Package,
  Wrench,
} from 'lucide-react';

const problems = [
  'Production plans ignore real capacity',
  'Materials arrive late or too early',
  'Unplanned machine breakdowns',
  'Maintenance tracked on paper',
  'No live view of machine status',
  'Hard to adapt to new products',
];

const monotsukuriPrinciples = [
  'Japanese quality standards in every process',
  'Proven manufacturing expertise for your challenges',
  'Better efficiency by applying Monotsukuri principles',
  'More value from every machine, person and material',
];

const solutions = [
  {
    icon: CalendarDays,
    action: 'Plan',
    title: 'Production planning (APS)',
    description:
      'Advanced Planning and Scheduling: an integrated supply planning solution that covers all of production planning, unifying conventional planning systems.',
    points: ['Production schedule and quantities', 'Equipment and staff capacity', 'Production sequence and materials'],
  },
  {
    icon: Wrench,
    action: 'Maintain',
    title: 'Maintenance (CMMS)',
    description:
      'A Computerized Maintenance Management System that flexibly handles a wide range of asset maintenance tasks, from scheduling to tracking equipment performance.',
    points: ['Maintenance scheduling', 'Equipment performance tracking', 'Uptime across operations'],
  },
  {
    icon: Cpu,
    action: 'Connect',
    title: 'PLC IoT devices',
    description:
      'Collect real-time data from IoT-connected PLC devices to expand what your systems can do.',
    points: ['Predictive maintenance', 'Smarter insights', 'Process automation'],
  },
];

const apsModules = [
  {
    abbreviation: 'MPS',
    name: 'Master Production Schedule',
    question: 'What and how much',
    description: 'Plan the production schedule and quantity.',
  },
  {
    abbreviation: 'CRP',
    name: 'Capacity Requirements Planning',
    question: 'Who and which machine',
    description: 'Plan the equipment and human capacity needed for manufacturing.',
  },
  {
    abbreviation: 'FCS',
    name: 'Finite Capacity Scheduling',
    question: 'In what order',
    description: 'Plan the production sequence of products and parts.',
  },
  {
    abbreviation: 'MRP',
    name: 'Material Requirements Planning',
    question: 'With which materials',
    description: 'Plan the quantity of materials and parts you need.',
  },
];

const benefits = [
  {
    icon: BadgeCheck,
    title: 'Japanese quality',
    description:
      'Precision, consistency and continuous improvement, the Monotsukuri way, in every product you make.',
  },
  {
    icon: Gauge,
    title: 'Higher efficiency',
    description:
      'Apply Monotsukuri principles to modern processes and get more from the same resources.',
  },
  {
    icon: CalendarDays,
    title: 'Realistic plans',
    description: 'Schedules based on real machine and staff capacity, not guesswork.',
  },
  {
    icon: Package,
    title: 'Right materials, right time',
    description: 'Plan materials and parts against the schedule to avoid shortages and excess stock.',
  },
  {
    icon: Wrench,
    title: 'Less downtime',
    description: 'Planned and predictive maintenance keeps equipment running.',
  },
  {
    icon: Cpu,
    title: 'Live visibility',
    description: 'See machine status and performance in real time from PLC IoT data.',
  },
];

export default async function ManufacturingOperation({
  params,
}: {
  params: Promise<{ language: string }>;
}) {
  const { language } = await params;
  const contactHref = `/${language}/contact`;

  return (
    <main className="bg-white text-gray-900">
      <section className="bg-gray-950 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 md:py-20 lg:grid-cols-2 lg:px-12 lg:py-24">
          <div>
            <Link
              href={`/${language}/services`}
              className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray-300 transition hover:text-white"
            >
              Home <span aria-hidden="true">/</span> Services <span aria-hidden="true">/</span> Manufacturing Operation
            </Link>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-orange-400">
              Manufacturing Operation · Monotsukuri
            </p>
            <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight md:text-5xl">
              Run your factory with{' '}
              <span className="text-orange-400">Japanese Monotsukuri</span>{' '}
              know-how
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-300">
              Plan production, maintain equipment and see machine data in real
              time. Our solutions bring Japanese Monotsukuri (物作り) principles
              and Japanese quality to modern factories, aligned with Industry 4.0
              and ESG, so you can work more efficiently while you grow.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={contactHref}
                className="inline-flex items-center gap-2 rounded-full bg-orange-600 px-6 py-3.5 font-semibold text-white transition hover:bg-orange-500"
              >
                Talk to our team <ArrowRight size={18} />
              </Link>
              <a
                href="#solutions"
                className="rounded-full border border-white/30 px-6 py-3.5 font-semibold text-white transition hover:border-white"
              >
                See our solutions
              </a>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-3 border-t border-white/15 pt-6">
              {[
                ['APS', 'production planning'],
                ['CMMS', 'maintenance'],
                ['PLC IoT', 'real-time data'],
              ].map(([label, detail]) => (
                <div key={label}>
                  <p className="font-bold text-orange-400">{label}</p>
                  <p className="mt-1 text-xs leading-5 text-gray-400">{detail}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative min-h-[340px] overflow-hidden rounded-3xl border border-white/10 md:min-h-[440px]">
            <Image
              src="/images/shop-floor-1.jpg"
              alt="Manufacturing shop floor"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-950/75 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/15 bg-gray-950/80 p-5 backdrop-blur md:bottom-7 md:left-7 md:right-7">
              <p className="font-semibold">Japanese Monotsukuri</p>
              <p className="mt-1 text-sm text-gray-300">
                Japanese quality · Industry 4.0 and ESG aligned · Value-driven
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:py-20 lg:px-12">
        <div className="mb-9 max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-orange-600">
            The challenge
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
            Efficiency and growth <span className="text-orange-600">at the same time</span>
          </h2>
          <p className="mt-4 leading-7 text-gray-600">
            Balancing operational efficiency with economic diversification is
            hard. Optimising processes while adapting to changing demand makes
            planning and resource allocation complicated.
          </p>
        </div>
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h3 className="text-xl font-bold">Sound familiar?</h3>
            <p className="mt-2 text-gray-600">
              Plans live in spreadsheets, and the factory floor tells a different story.
            </p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {problems.map((problem) => (
                <li key={problem} className="flex items-start gap-2 text-sm leading-6 text-gray-700">
                  <CircleX size={18} className="mt-0.5 shrink-0 text-orange-600" />
                  {problem}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-gray-950 p-7 text-white md:p-8">
            <p className="text-sm font-semibold text-orange-400">Our answer</p>
            <h3 className="mt-2 text-2xl font-bold">Harnessing Japanese Monotsukuri</h3>
            <p className="mt-4 leading-7 text-gray-300">
              Monotsukuri (物作り) is the Japanese art of making things well,
              through craftsmanship and continuous improvement. We bring it to
              your factory with modern systems.
            </p>
            <ul className="mt-5 space-y-3">
              {monotsukuriPrinciples.map((principle) => (
                <li key={principle} className="flex items-start gap-2 text-sm leading-6 text-gray-300">
                  <Check size={18} className="mt-0.5 shrink-0 text-orange-400" />
                  {principle}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="solutions" className="bg-orange-50/70 px-6 py-16 md:py-20">
        <div className="mx-auto max-w-7xl lg:px-12">
          <div className="mb-9 max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-orange-600">
              Major solutions
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
              Plan, maintain and <span className="text-orange-600">connect</span>
            </h2>
            <p className="mt-4 leading-7 text-gray-600">
              Three solutions that work on their own or together.
            </p>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {solutions.map(({ icon: Icon, action, title, description, points }) => (
              <article key={title} className="rounded-3xl border border-orange-100 bg-white p-7">
                <Icon size={25} className="text-orange-600" />
                <p className="mt-4 text-xs font-bold uppercase tracking-wider text-orange-600">{action}</p>
                <h3 className="mt-2 text-xl font-bold">{title}</h3>
                <p className="mt-3 leading-7 text-gray-600">{description}</p>
                <ul className="mt-5 space-y-2.5">
                  {points.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-sm text-gray-600">
                      <Check size={17} className="mt-0.5 shrink-0 text-orange-600" />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:py-20 lg:px-12">
        <div className="mb-9 max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-orange-600">
            Inside APS
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
            Four modules, <span className="text-orange-600">one plan</span>
          </h2>
          <p className="mt-4 leading-7 text-gray-600">
            APS unifies the capabilities of conventional production planning
            systems in four key modules.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {apsModules.map(({ abbreviation, name, question, description }) => (
            <article key={abbreviation} className="rounded-2xl border border-gray-200 p-5">
              <span className="inline-flex rounded-lg bg-orange-50 px-3 py-1.5 text-sm font-bold text-orange-700">
                {abbreviation}
              </span>
              <p className="mt-4 text-xs font-semibold uppercase leading-5 tracking-wide text-gray-500">{name}</p>
              <h3 className="mt-2 font-bold">{question}</h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-gray-50 px-6 py-16 md:py-20">
        <div className="mx-auto max-w-7xl lg:px-12">
          <div className="mb-9">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-orange-600">Benefits</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
              The value you <span className="text-orange-600">gain</span>
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map(({ icon: Icon, title, description }) => (
              <article key={title} className="rounded-2xl bg-white p-5">
                <Icon size={23} className="text-orange-600" />
                <h3 className="mt-3 font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:py-20 lg:px-12">
        <div className="mb-9 max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-orange-600">Get started</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
            From assessment to <span className="text-orange-600">results</span>
          </h2>
          <p className="mt-4 leading-7 text-gray-600">We work with you at every step.</p>
        </div>
        <ol className="grid gap-5 md:grid-cols-3">
          {[
            ['Assess', 'Review how you plan production, maintain equipment and collect machine data today.'],
            ['Pilot', 'Start with one line or plant, with APS, CMMS or PLC IoT where it matters most.'],
            ['Scale', 'Extend to more lines and plants, and connect the systems together.'],
          ].map(([title, description], index) => (
            <li key={title} className="rounded-2xl border border-gray-200 p-6">
              <span className="text-sm font-bold text-orange-600">0{index + 1}</span>
              <h3 className="mt-3 text-xl font-bold">{title}</h3>
              <p className="mt-3 leading-7 text-gray-600">{description}</p>
            </li>
          ))}
        </ol>
        <Link
          href={contactHref}
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-orange-600 px-6 py-3.5 font-semibold text-white transition hover:bg-orange-500"
        >
          Talk to our team <ArrowRight size={18} />
        </Link>
      </section>

      <section className="bg-orange-50/70 px-6 py-16 md:py-20">
        <div className="mx-auto max-w-7xl lg:px-12">
          <div className="mb-8">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-orange-600">Related</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight">Works well with</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              ['DocKITA® AI Workflow Management', 'Close the ERP and MES gaps with smart digital workflows.', '/docKITA'],
              ['Domain Twin™', 'Predict outcomes from your experts’ know-how, on-premise.', '/ai-prediction-optimization'],
              ['Physical AI', 'Drones, cobots, AGV robots and IoT on one platform.', '/physical-ai'],
            ].map(([title, description, href]) => (
              <Link
                key={title}
                href={`/${language}${href}`}
                className="rounded-2xl border border-gray-200 bg-white p-5 transition hover:border-orange-300"
              >
                <h3 className="font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">{description}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-orange-600">
                  Learn more <ArrowRight size={16} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-950 px-6 py-14 text-center text-white md:py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold md:text-4xl">Make your factory work smarter</h2>
          <p className="mt-3 text-gray-300">Tell us what you want to automate.</p>
          <Link
            href={contactHref}
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-orange-600 px-6 py-3.5 font-semibold text-white transition hover:bg-orange-500"
          >
            Request a Demo <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
