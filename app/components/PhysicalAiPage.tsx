import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Bot,
  Check,
  Cpu,
  Drone,
  Factory,
  Map,
  Search,
  ShieldCheck,
  Sun,
  Trees,
  Building2,
  Unplug,
} from 'lucide-react';

const droneSolutions = [
  {
    icon: Search,
    label: 'Inspect',
    title: 'Aerial inspection',
    description: 'Find faults on assets that are high, large or hard to reach.',
    points: ['Cracks, corrosion and damage', 'Thermal hotspots', 'Leaks and missing parts'],
  },
  {
    icon: Map,
    label: 'Map',
    title: 'Surveying and mapping',
    description: 'Turn flights into accurate maps and measurements.',
    points: ['Site maps and 3D models', 'Stockpile volumes', 'Construction progress'],
  },
  {
    icon: ShieldCheck,
    label: 'Monitor',
    title: 'Site monitoring',
    description: 'Keep watch over wide areas, on a schedule or on demand.',
    points: ['Perimeter and security patrols', 'People and vehicle detection', 'Crop and plant health'],
  },
];

const useCases = [
  {
    icon: Sun,
    category: 'Energy',
    title: 'Solar farm inspection',
    description: 'Spot hotspots, soiling and damaged panels across the whole farm in a single flight.',
  },
  {
    icon: Building2,
    category: 'Buildings',
    title: 'Facade and roof inspection',
    description: 'Check walls and roofs for cracks, leaks and loose parts, with no scaffolding.',
  },
  {
    icon: Factory,
    category: 'Construction',
    title: 'Progress tracking',
    description: 'Compare each flight with the plan to see progress, volumes and delays.',
  },
  {
    icon: Trees,
    category: 'Agriculture',
    title: 'Plantation health',
    description: 'Find stressed or diseased trees and plan fertiliser and harvesting.',
  },
  {
    icon: Cpu,
    category: 'Utilities',
    title: 'Tower and line inspection',
    description: 'Inspect telecom towers and power lines without climbing.',
  },
  {
    icon: ShieldCheck,
    category: 'Security',
    title: 'Site security patrol',
    description: 'Patrol large sites and get alerts when people or vehicles are detected.',
  },
];

const roboticsServices = [
  {
    icon: Drone,
    title: 'Custom robotics development',
    description: 'Autonomous machines, robotic arms and mobile robots designed for your workflows.',
  },
  {
    icon: Cpu,
    title: 'IoT system integration',
    description: 'Smart devices and sensors that connect your physical assets to powerful digital insights.',
  },
  {
    icon: Factory,
    title: 'AI-driven analytics',
    description: 'Turn real-time data into actionable decisions with predictive and prescriptive analytics.',
  },
  {
    icon: Unplug,
    title: 'Seamless connectivity',
    description: 'Devices, robots and systems that communicate securely and efficiently.',
  },
  {
    icon: ArrowRight,
    title: 'End-to-end solutions',
    description: 'From hardware design and prototyping to software development and integration.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure and scalable',
    description: 'Future-proof architecture built with security and scalability in mind.',
  },
];

export default function PhysicalAiPage({ language }: { language: string }) {
  const contactHref = `/${language}/contact`;

  return (
    <main className="bg-white text-gray-900">
      <section className="overflow-hidden bg-gray-950 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 md:py-20 lg:grid-cols-2 lg:px-12 lg:py-24">
          <div>
            <Link
              href={`/${language}`}
              className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray-300 transition hover:text-white"
            >
              Home <span aria-hidden="true">/</span> Services <span aria-hidden="true">/</span> Physical AI
            </Link>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-orange-400">
              Physical AI · Drone AI
            </p>
            <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight md:text-5xl">
              AI drones that{' '}
              <span className="text-orange-400">see, inspect and report</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-300">
              Our drone AI flies over your sites, captures images from the air
              and uses vision AI to find problems automatically. Inspect large,
              high or hard-to-reach assets faster and more safely, and get clear
              findings instead of thousands of photos.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={contactHref}
                className="inline-flex items-center gap-2 rounded-full bg-orange-600 px-6 py-3.5 font-semibold text-white transition hover:bg-orange-500"
              >
                Plan a drone pilot <ArrowRight size={18} />
              </Link>
              <a
                href="#how"
                className="rounded-full border border-white/30 px-6 py-3.5 font-semibold text-white transition hover:border-white"
              >
                See how it works
              </a>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-3 border-t border-white/15 pt-6">
              {[
                ['Safer', 'no work at height'],
                ['Faster', 'whole sites from above'],
                ['Smarter', 'AI finds the issues'],
              ].map(([label, detail]) => (
                <div key={label}>
                  <p className="font-bold text-white">{label}</p>
                  <p className="mt-1 text-xs leading-5 text-gray-400">{detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative min-h-[340px] overflow-hidden rounded-3xl border border-white/10 bg-gray-900 md:min-h-[440px]">
            <Image
              src="/images/mfg.png"
              alt="Illustrative drone view of a solar farm"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover opacity-70"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/20 to-gray-950/25" />
            <div className="absolute inset-x-5 top-5 flex items-center justify-between rounded-xl border border-white/15 bg-gray-950/75 px-4 py-3 text-xs font-semibold tracking-wide text-white backdrop-blur">
              <span>DRONE 01 · SOLAR FARM</span>
              <span>ALT 45 m · AI ON</span>
            </div>
            <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/15 bg-gray-950/80 p-5 backdrop-blur md:bottom-7 md:left-7 md:right-7">
              <p className="font-semibold">Vision AI</p>
              <p className="mt-1 text-sm text-gray-300">
                Hotspots · soiling · vegetation
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="how" className="mx-auto max-w-7xl px-6 py-16 md:py-20 lg:px-12">
        <div className="mb-9 max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-orange-600">
            How it works
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
            How it works
          </h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          <article className="rounded-2xl border border-gray-200 p-6">
            <span className="text-sm font-bold text-orange-600">1 · Capture</span>
            <h3 className="mt-3 text-xl font-bold">Capture images from the air</h3>
            <p className="mt-3 leading-7 text-gray-600">
              Our drone AI flies over your sites, captures images from the air
              and uses vision AI to find problems automatically.
            </p>
          </article>
          <article className="rounded-2xl border border-gray-200 p-6">
            <span className="text-sm font-bold text-orange-600">2 · Recognise</span>
            <h3 className="mt-3 text-xl font-bold">Vision AI finds issues</h3>
            <p className="mt-3 leading-7 text-gray-600">
              AI checks every image and marks defects, objects and changes.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-gray-600">
              <li className="flex gap-2"><Check size={17} className="shrink-0 text-orange-600" />Trained on your experts’ judgement</li>
              <li className="flex gap-2"><Check size={17} className="shrink-0 text-orange-600" />Consistent on every flight</li>
            </ul>
          </article>
          <article className="rounded-2xl border border-gray-200 p-6">
            <span className="text-sm font-bold text-orange-600">3 · Act</span>
            <h3 className="mt-3 text-xl font-bold">Report and respond</h3>
            <p className="mt-3 leading-7 text-gray-600">
              Findings become a clear report, alerts or work orders.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-gray-600">
              <li className="flex gap-2"><Check size={17} className="shrink-0 text-orange-600" />Location of every issue</li>
              <li className="flex gap-2"><Check size={17} className="shrink-0 text-orange-600" />Track changes over time</li>
            </ul>
          </article>
        </div>
      </section>

      <section className="bg-orange-50/70 px-6 py-16 md:py-20">
        <div className="mx-auto max-w-7xl lg:px-12">
          <div className="mb-9 max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-orange-600">
              What we deliver
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
              Three ways drone AI helps
            </h2>
            <p className="mt-4 leading-7 text-gray-600">
              Choose one, or combine them for your sites.
            </p>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {droneSolutions.map(({ icon: Icon, label, title, description, points }) => (
              <article key={title} className="rounded-3xl border border-orange-100 bg-white p-7">
                <Icon size={25} className="text-orange-600" />
                <p className="mt-4 text-xs font-bold uppercase tracking-wider text-orange-600">{label}</p>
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
            Use cases
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
            Where drone AI works
          </h2>
          <p className="mt-4 leading-7 text-gray-600">A few examples. There are many more.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {useCases.map(({ icon: Icon, category, title, description }, index) => (
            <article key={title} className="rounded-2xl border border-gray-200 p-5">
              <div className="flex items-center gap-3">
                <Icon size={22} className="text-orange-600" />
                <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                  Use case {String(index + 1).padStart(2, '0')} · {category}
                </p>
              </div>
              <h3 className="mt-4 font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">{description}</p>
            </article>
          ))}
        </div>
        <div className="mt-6 flex flex-col gap-5 rounded-2xl bg-gray-50 p-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="font-bold">And many more</h3>
            <p className="mt-1 text-sm leading-6 text-gray-600">
              If it is big, high, remote or risky to inspect, a drone with AI can probably help.
            </p>
          </div>
          <Link
            href={contactHref}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-orange-600 px-5 py-3 font-semibold text-white transition hover:bg-orange-500"
          >
            Ask about your site <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      <section className="bg-orange-50/70 px-6 py-16 md:py-20">
        <div className="mx-auto max-w-7xl lg:px-12">
          <div className="mb-9 max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-orange-600">
              Robotics and IoT
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
              Robots, drones and sensors on one connected platform
            </h2>
            <p className="mt-4 leading-7 text-gray-600">
              Robots and cobots work best when they share the same network and
              their real-time data comes together in a single platform. We build
              that for you. Innovate. Automate. Connect.
            </p>
          </div>
          <div className="grid gap-6 lg:grid-cols-[1fr_auto_1.2fr_auto_1fr] lg:items-center">
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                ['AI drones', 'Inspect, map, monitor'],
                ['AI cobots', 'Robotic arms'],
                ['AGV robots', 'Mobile robots'],
                ['IoT sensors', 'Smart devices'],
              ].map(([title, detail]) => (
                <div key={title} className="rounded-2xl border border-orange-100 bg-white p-4">
                  <Bot size={22} className="text-orange-600" />
                  <p className="mt-3 font-bold">{title}</p>
                  <p className="mt-1 text-sm text-gray-600">{detail}</p>
                </div>
              ))}
            </div>
            <ArrowRight className="hidden text-orange-500 lg:block" />
            <div className="rounded-3xl bg-gray-950 p-7 text-white">
              <p className="text-sm font-semibold text-orange-400">One platform</p>
              <h3 className="mt-2 text-xl font-bold">All your real-time data together</h3>
              <ul className="mt-5 space-y-3 text-sm text-gray-300">
                {['Live dashboards across sites', 'AI-driven predictive analytics', 'Alerts and remote control'].map((point) => (
                  <li key={point} className="flex gap-2">
                    <Check size={17} className="shrink-0 text-orange-400" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            <ArrowRight className="hidden text-orange-500 lg:block" />
            <div className="grid gap-3">
              {[
                ['Higher efficiency', 'Automate repetitive work'],
                ['More precision', 'Consistent, data-driven results'],
                ['Lower costs', 'A connected system that grows with you'],
              ].map(([title, detail]) => (
                <div key={title} className="rounded-2xl border border-orange-100 bg-white p-4">
                  <p className="font-bold">{title}</p>
                  <p className="mt-1 text-sm text-gray-600">{detail}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {roboticsServices.map(({ icon: Icon, title, description }) => (
              <article key={title} className="rounded-2xl border border-orange-100 bg-white p-5">
                <Icon size={22} className="text-orange-600" />
                <h3 className="mt-3 font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">{description}</p>
              </article>
            ))}
          </div>
          <p className="mt-5 text-sm text-gray-600">
            Tailored to your industry: manufacturing, logistics, healthcare, agriculture and smart cities.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:py-20 lg:px-12">
        <div className="mb-9 max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-orange-600">
            Get started
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
            From first flight to full operation
          </h2>
          <p className="mt-4 leading-7 text-gray-600">We work with you at every step.</p>
        </div>
        <ol className="grid gap-5 md:grid-cols-3">
          {[
            ['Assess', 'Agree the sites, assets and issues to find, and plan flights in line with local aviation rules.'],
            ['Pilot', 'Fly a pilot, train the AI with your experts and review the findings together.'],
            ['Scale and connect', 'Roll out to more sites and connect drones, robots and sensors on one platform.'],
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
          Plan a drone pilot <ArrowRight size={18} />
        </Link>
      </section>

      <section className="bg-orange-50/70 px-6 py-16 md:py-20">
        <div className="mx-auto max-w-7xl lg:px-12">
          <div className="mb-8">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-orange-600">
              Related
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight">Works well with</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              ['AI Application Customization', 'Vision AI, AI agents and chatbots built around your business.', '/ai-application-customize'],
              ['DocKITA® AI Workflow Management', 'Turn drone findings into inspection forms and approvals.', '/docKITA'],
              ['Secure Port Access (KUROKO)', 'Secure remote access to equipment at your sites.', '/cyber-security'],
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
          <h2 className="text-3xl font-bold md:text-4xl">Put AI in the air</h2>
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
