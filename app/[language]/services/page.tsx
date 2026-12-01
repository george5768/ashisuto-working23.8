import Link from 'next/link';
import { ArrowRight, Bot, Factory } from 'lucide-react';

const services = [
  {
    icon: Bot,
    description: 'Drones, AI cobots, AGV robots & IoT in the real world',
    title: 'Physical AI',
    tag: 'Innovate. Automate. Connect.',
    detail:
      'Physical AI puts intelligence into machines that sense and move in the real world: AI drones, AI cobots, AGV robots and connected IoT systems.',
    href: '/physical-ai',
    iconStyle: 'bg-orange-50 text-orange-600',
  },
  {
    icon: Factory,
    description: 'Japanese Monotsukuri know-how',
    title: 'Manufacturing Operation',
    tag: 'Industry 4.0 and ESG aligned',
    detail: 'Operational efficiency is vital.',
    href: '/manufacturing-operation',
    iconStyle: 'bg-slate-100 text-slate-700',
  },
];

export default async function ServicesPage({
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
              Co-created with you
            </p>
            <h1 className="mt-4 text-5xl font-bold tracking-tight md:text-7xl">
              <span className="text-orange-600">Services</span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-gray-600">
              End-to-end development services from concept to deployment:
              Physical AI and manufacturing operations.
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

      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-2">
          {services.map(({ icon: Icon, ...service }) => (
            <article
              key={service.title}
              className="flex h-full flex-col rounded-3xl border border-gray-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg md:p-9"
            >
              <span
                className={`flex h-14 w-14 items-center justify-center rounded-2xl ${service.iconStyle}`}
              >
                <Icon size={28} aria-hidden="true" />
              </span>
              <p className="mt-6 text-sm font-medium text-gray-500">
                {service.description}
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight">
                {service.title}
              </h2>
              <p className="mt-3 font-semibold text-orange-600">{service.tag}</p>
              <p className="mt-5 flex-1 leading-7 text-gray-600">
                {service.detail}
              </p>
              <Link
                href={`/${language}${service.href}`}
                className="mt-7 inline-flex items-center gap-2 font-semibold text-orange-600"
              >
                Learn more <ArrowRight size={17} />
              </Link>
            </article>
          ))}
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
          <h2 className="text-3xl font-bold md:text-4xl">
            Ready to see it in action?
          </h2>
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
