import SourceSolutionLayout from '@/app/components/SourceSolutionLayout';

export default async function DocKitaPage({
  params,
}: {
  params: Promise<{ language: string }>;
}) {
  const { language } = await params;

  return (
    <SourceSolutionLayout
      language={language}
      category="AI Workflow Management System"
      brandSrc="/images/dockitaR_white-cropped.png"
      brandAlt="DocKITA® by ashisuto"
      imageSrc="/videos/DocKITA.gif"
      imageAlt="DocKITA demo: a form opened as a digital form on a laptop, with a live dashboard"
      title="Close the ERP and MES gaps with smart digital workflows"
      description="DocKITA® converts the forms and checklists your teams keep in Microsoft Excel and Word into digital forms, with the same layouts they already know. Built for indoor and outdoor operations in manufacturing, construction and healthcare, with signature approval, full traceability and live dashboards."
      primaryAction="Start digitising"
      secondaryAction={{ label: 'See signature approval', href: '#signature-approval' }}
      stats={[
        { value: 'Same layouts', label: 'no retraining' },
        { value: 'E-signature', label: 'multi-level approval' },
        { value: 'No code', label: 'to build apps' },
      ]}
      sections={[
        {
          layout: 'problem',
          title: 'The gap your core systems leave behind',
          description:
            'ERP, MES and project systems run the business. But much of the daily work in factories, on construction sites and in hospitals still runs on forms and checklists in Excel and Word.',
          cards: [
            {
              title: 'Sound familiar?',
              items: [
                'Standard systems are too rigid for the forms, checklists and approvals that every line and every site handles differently, so teams fall back on Excel and Word files.',
                'Manual approvals and sign-offs',
                'Problems remain after ERP go-live',
                'Data scattered in many files',
                'Many tools used to record data',
                'Staff resist new systems',
                'Custom workflows are expensive',
              ],
            },
          ],
          note: 'DocKITA® digitises the daily work below your core systems and connects it to them.',
        },
        {
          id: 'signature-approval',
          title: 'Signature Approval Workflow Management System',
          description:
            'Stop chasing people for signatures. DocKITA® sends every form to the right approvers in the right order, collects their e-signatures online and keeps a complete record of each approval.',
          cards: [
            {
              title: 'Built-in signature approval',
              items: [
                'Assign signatories and multi-level approval chains to match your process',
                'Sign anytime, anywhere, on desktop, tablet or mobile',
                'See where every form is in the approval flow, in real time',
                'A full audit trail of who approved what, and when',
              ],
            },
            {
              title: 'Real-time signature approval workflow',
              items: [
                'Forms submitted today · 1,248',
                'Pending approvals · 17',
                'Checklists on time · 96%',
                'Inspections by site · A · B · C · D · E',
                'Approval status · 82% · Approved · In review · Rejected',
              ],
            },
          ],
          note: 'Illustrative dashboard. Each one is designed around your own KPIs.',
        },
        {
          layout: 'feature',
          title: 'Data Visualization Dashboards',
          description:
            'Every form your team submits becomes live data. DocKITA® brings it together in custom dashboards, so managers see what is happening across lines and sites in real time, without compiling Excel reports.',
          items: [
            'Custom dashboards designed around your KPIs',
            'A real-time view of every form, approval and checklist',
            'Trace any figure back to the original entry',
            'AI prediction to spot issues before they happen',
          ],
        },
        {
          layout: 'steps',
          title: 'From Excel and Word to live data in three steps',
          description:
            'Your forms keep their original look, so your team can start using them straight away.',
          cards: [
            {
              title: 'Digitise your forms',
              description:
                'We turn your Excel and Word forms and checklists into digital forms, keeping their original format and alignment.',
            },
            {
              title: 'Fill in and sign online',
              description:
                'Each form works in any web browser on desktop, tablet and mobile, in the office, on the factory floor or on site.',
            },
            {
              title: 'See data in real time',
              description:
                'Every entry is stored in a database, ready for dashboards and analysis.',
            },
          ],
        },
        {
          layout: 'catalog',
          title: 'Everything you need to go digital',
          description:
            'One platform for forms, approvals, data and dashboards, built around the way you already work.',
          cards: [
            {
              title: 'Signature approval workflow',
              description: 'Assign signatories and multi-level approvals. Sign anytime, anywhere.',
            },
            {
              title: 'Digital form templates',
              description: 'Keep your existing Excel and Word templates, now in a digital system.',
            },
            {
              title: 'Process workflow',
              description: 'Route each form through the right steps and people automatically.',
            },
            {
              title: 'Full data traceability',
              description: 'Every entry is recorded with who, what and when, ready for audits.',
            },
            {
              title: 'Analytics dashboards',
              description: 'Custom dashboards and AI prediction turn your form data into insight.',
            },
            {
              title: 'Integration and IoT',
              description: 'Connect to ERP, MES, third-party databases and IoT devices.',
            },
          ],
        },
        {
          layout: 'catalog',
          title: 'What you can digitise with DocKITA®',
          description:
            'A few examples across manufacturing, construction and healthcare, indoors and outdoors. There are many more.',
          cards: [
            {
              title: 'Manufacturing · Quality inspection checklists',
              description: 'Record QC results on tablets, with photos and instant alerts for failures.',
            },
            {
              title: 'Manufacturing · Shift and production logs',
              description: 'Replace Excel logs with forms that feed live output dashboards.',
            },
            {
              title: 'Manufacturing · Machine maintenance records',
              description: 'Run daily checklists and work orders, with a full history for every machine.',
            },
            {
              title: 'Construction · Site inspection checklists',
              description: 'Inspect work on site from a phone or tablet, with photos and sign-off.',
            },
            {
              title: 'Construction · Daily site diaries and progress reports',
              description: 'Log manpower, weather and progress from the field, ready for the project team.',
            },
            {
              title: 'Construction · Safety permits and toolbox talks',
              description: 'Issue permits to work and record safety briefings, signed on the spot.',
            },
            {
              title: 'Healthcare · Patient registration and consent',
              description: 'Collect patient details and consent on a tablet, signed and stored securely.',
            },
            {
              title: 'Healthcare · Nursing and ward checklists',
              description: 'Complete ward rounds and care checklists at the bedside, with a full record.',
            },
            {
              title: 'Healthcare · Medical equipment and facility logs',
              description: 'Track equipment checks, cleaning and maintenance across every ward.',
            },
          ],
          note: 'These are just a few examples. If your team runs it on an Excel or Word form or checklist, DocKITA® can digitise it.',
        },
        {
          title: 'Built for your industry',
          description: 'Manufacturing, construction and healthcare, indoors and outdoors.',
          cards: [
            {
              title: 'Indoors and outdoors',
              description:
                'Works on the factory floor, out on site and in hospitals and clinics, on desktop, tablet or mobile.',
            },
            {
              title: 'Zero familiarisation time',
              description:
                'Forms look exactly like the ones your team already uses, so they can start without training.',
            },
            {
              title: 'No code, fully customised',
              description: 'Matched to your forms, workflows and sites, without programming skills.',
            },
            {
              title: 'Ready for AI',
              description:
                'Clean, structured operational data is the ideal input for prediction with Domain Twin™.',
            },
          ],
        },
        {
          layout: 'steps',
          title: 'Go digital, one process at a time',
          description: 'Start with the forms that cause the most pain, then expand across your sites.',
          cards: [
            {
              title: 'Share your forms',
              description:
                'Send us your Excel and Word forms and checklists, and the approval steps you use today.',
            },
            {
              title: 'We digitise them',
              description: 'We build your digital forms and workflows, keeping their original look.',
            },
            {
              title: 'Go live and grow',
              description: 'Your team starts using them, and you add more processes over time.',
            },
          ],
        },
      ]}
      related={[
        { title: 'Domain Twin™', href: '/ai-prediction-optimization' },
        { title: 'Secure Port Access (KUROKO)', href: '/cyber-security' },
        { title: 'AI Application Customization', href: '/ai-application-customize' },
      ]}
      closingTitle="Turn Excel and Word forms into smart workflows"
      closingText="Tell us what you want to automate."
      closingAction="Request a Demo"
    />
  );
}
