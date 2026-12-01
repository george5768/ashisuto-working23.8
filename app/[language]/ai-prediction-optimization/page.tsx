import SourceSolutionLayout from '@/app/components/SourceSolutionLayout';

export default async function DomainTwinPage({
  params,
}: {
  params: Promise<{ language: string }>;
}) {
  const { language } = await params;

  return (
    <SourceSolutionLayout
      language={language}
      category="Domain Twin™ · No-code AI platform"
      imageSrc="/images/DomainTwin.jpeg"
      imageAlt="Domain Twin"
      title="Turn your experts’ know-how into AI that predicts"
      description="Domain Twin™ learns your business operation by replicating your senior experts’ experience and knowledge into AI, so your team can predict outcomes, find the best settings and make judgements just like them, without writing code and on your own on-premise server."
      primaryAction="Request a proof of concept"
      secondaryAction={{ label: 'View customer results', href: '#results' }}
      stats={[
        { value: '1–2 weeks', label: 'to build a model' },
        { value: 'No code', label: 'no data scientists' },
        { value: 'On-premise', label: 'on your own server' },
      ]}
      sections={[
        {
          title: 'One platform, from data to decisions',
          description:
            'Domain Twin captures what your experts know, turns it into AI models, and puts those models in the hands of your whole team.',
          cards: [
            {
              title: 'AutoML',
              description: 'Builds prediction models from your data and expert input.',
            },
            {
              title: 'AI Library',
              description: 'Stores and improves every model over time. You own them.',
            },
            {
              title: 'AI Studio',
              description: 'Ask questions, run “what if” simulations and build AI agents.',
            },
            {
              title: 'Security & Governance',
              description: 'Controls access, applies your policies and audits every model.',
            },
          ],
        },
        {
          layout: 'catalog',
          title: 'What you can do with Domain Twin',
          description:
            'Six common use cases where manufacturers use Domain Twin to predict problems before they happen.',
          cards: [
            {
              title: 'Production',
              description:
                'Optimise machine settings. Find the parameters most likely to meet spec, with fewer trial runs.',
            },
            {
              title: 'Quality',
              description:
                'Predict quality and yield. Identify likely failures before final test, not after.',
            },
            {
              title: 'Maintenance',
              description:
                'Predictive maintenance. Detect early signs of failure and fix machines before they break down.',
            },
            {
              title: 'Supply chain',
              description: 'Forecast demand and inventory. Know what to order, how much and when.',
            },
            {
              title: 'Sales',
              description: 'Quote with confidence. Price new jobs from actual costs, not estimates.',
            },
            {
              title: 'Facilities',
              description: 'Reduce energy use. Run chillers and furnaces at optimal settings.',
            },
          ],
        },
        {
          id: 'results',
          layout: 'metrics',
          title: 'Proven in real factories',
          description: 'Measured outcomes from Domain Twin customer projects.',
          cards: [
            { title: 'Tyre manufacturing', description: '12 → 3.5 days' },
            { title: 'Semiconductor', description: '−30%' },
            { title: 'CNC machining', description: '+25%' },
            { title: 'Equipment monitoring', description: '−15.5%' },
            { title: 'Supply chain', description: '−12.2%' },
            { title: 'Facilities', description: '−10.2%' },
          ],
          note: 'Results from individual customer projects. Customer names withheld for confidentiality.',
        },
        {
          title: 'Built for manufacturers',
          cards: [
            {
              title: '100% on-premise',
              description:
                'Installed on your own on-premise server. Your data never leaves your site, and you own every model.',
            },
            {
              title: 'No coding required',
              description: 'Your engineers build models themselves, in weeks rather than months.',
            },
            {
              title: 'Predictions you can verify',
              description:
                'Each prediction is tested on unseen data and shows its accuracy and key drivers.',
            },
            {
              title: 'Start with the data you have',
              description:
                'Begin with your SOPs and documents, and add predictive models as data grows.',
            },
          ],
        },
        {
          layout: 'steps',
          title: 'Prove the value on your own data',
          description:
            'A no-cost proof of concept shows what Domain Twin can do before you commit.',
          cards: [
            {
              title: 'Select a use case',
              description:
                'Choose one real problem, such as a machine setting, a quotation or a breakdown.',
            },
            {
              title: 'Test on your records',
              description:
                'The model learns from historical data and predicts results it has not seen.',
            },
            {
              title: 'Review the outcome',
              description:
                'Compare predictions with actual results, then decide on next steps.',
            },
          ],
        },
      ]}
      related={[
        { title: 'DocKITA® AI Workflow Management', href: '/docKITA' },
        { title: 'AI Application Customization', href: '/ai-application-customize' },
        { title: 'Manufacturing Operation', href: '/manufacturing-operation' },
      ]}
      closingTitle="Turn your experts’ know-how into AI"
      closingText="Tell us what you want to automate."
      closingAction="Request a proof of concept"
    />
  );
}
