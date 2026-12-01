import SourceSolutionLayout from '@/app/components/SourceSolutionLayout';

export default async function AiApplicationCustomizationPage({
  params,
}: {
  params: Promise<{ language: string }>;
}) {
  const { language } = await params;

  return (
    <SourceSolutionLayout
      language={language}
      category="Vision AI · Accelerated Agentic AI · AI chatbots · Edge LLM"
      imageSrc="/images/ai-agent.png"
      imageAlt="AI Application Customization"
      title="Custom AI systems that see, understand and act"
      description="We design and build AI around your business. Using our domain twin methodology, we replicate your experts’ experience in recognising moving objects, still objects and images into AI, so it recognises them autonomously, like your experts would. AI agents and chatbots then understand what is happening and take action in your existing systems, in real time."
      primaryAction="Discuss your AI project"
      secondaryAction={{ label: 'See. Understand. Act.', href: '#see-understand-act' }}
      stats={[
        { value: 'Vision AI', label: 'Moving objects · Still objects · Images' },
        { value: 'AI agents', label: 'Send alerts and replies' },
        { value: '24/7', label: 'recognition' },
      ]}
      sections={[
        {
          layout: 'comparison',
          title: 'Why off-the-shelf AI falls short',
          description:
            'Every business works differently. Generic tools are not designed for the way your sites, cameras, teams and systems actually operate.',
          cards: [
            {
              title: 'Sound familiar?',
              items: [
                'Cameras record and staff check by eye, but the work still has to be done by hand.',
                'Nobody can watch every camera',
                'Visual checks are slow and inconsistent',
                'Generic chatbots do not know your business',
                'Customers wait for answers',
                'Data is locked in separate systems',
                'AI pilots never reach daily use',
              ],
            },
            {
              title: 'Our answer',
              description:
                'We combine vision AI, language AI and AI agents into one solution, trained on your images and knowledge and connected to your systems.',
              items: [
                'Domain twin methodology replicates your experts’ know-how',
                'Connected to your cameras, CRM, ERP and workflow systems',
                'Delivered and improved together with your team',
              ],
            },
          ],
        },
        {
          id: 'see-understand-act',
          layout: 'steps',
          title: 'See. Understand. Act.',
          description:
            'Each layer can be used on its own, or combined into one complete AI system.',
          cards: [
            {
              title: '1 · See · Vision AI',
              description:
                'Recognises what your cameras and photos capture, the way your experts would.',
              items: [
                'Moving objects in live video',
                'Still objects in a scene',
                'Images and photos',
              ],
            },
            {
              title: '2 · Understand · Language AI',
              description: 'Makes sense of what was seen, using your rules and knowledge.',
              items: [
                'Applies your business rules',
                'Answers in plain language',
                'Runs on Edge LLM if needed',
              ],
            },
            {
              title: '3 · Act · AI agents',
              description: 'Take the next step, automatically.',
              items: [
                'Send alerts and replies',
                'Update your business systems',
                'Hand over to people when needed',
              ],
            },
          ],
        },
        {
          layout: 'steps',
          title: 'Your experts’ eyes, built into AI',
          description:
            'We use our domain twin methodology to replicate your domain experts’ experience and knowledge of recognising moving objects, still objects and images into AI, for autonomous recognition.',
          cards: [
            {
              title: '1 · Capture · Expert know-how',
              description:
                'We work with your experts to capture how they recognise what matters.',
              items: [
                'What they look for, and why',
                'How they judge normal and abnormal',
                'Examples from your own sites and images',
              ],
            },
            {
              title: '2 · Twin · Replicate into AI',
              description:
                'Their experience and judgement is built into the recognition models.',
              items: [
                'Moving object recognition',
                'Still object recognition',
                'Image recognition',
              ],
            },
            {
              title: '3 · Recognise · Autonomous recognition',
              description:
                'AI recognises on its own, consistently and around the clock.',
              items: [
                'Expert-level judgement at scale',
                'Know-how kept when experts retire',
                'Agents act on what is recognised',
              ],
            },
          ],
          note: 'Domain twin is our methodology for turning your experts’ experience into AI that works on its own.',
        },
        {
          layout: 'catalog',
          title: 'Six AI capabilities, one partner',
          description: 'Choose what you need, or combine them into a single solution.',
          cards: [
            {
              title: 'Video · Moving object recognition',
              description:
                'Detect, track and count people, vehicles and equipment in live or recorded video.',
              items: [
                'Track movement across cameras',
                'Zone entry and safety alerts',
                'People and vehicle counting',
              ],
            },
            {
              title: 'Scene · Still object recognition',
              description:
                'Identify and check objects that stay in place, such as products, parts and assets.',
              items: [
                'Spot missing or misplaced items',
                'Detect defects and damage',
                'Check stock and shelf status',
              ],
            },
            {
              title: 'Photo · Image recognition',
              description: 'Classify and read photos and scanned images, at scale.',
              items: [
                'Sort and tag images automatically',
                'Read text, labels and codes',
                'Compare against reference images',
              ],
            },
            {
              title: 'Act · Accelerated Agentic AI',
              description:
                'AI agents that plan and carry out tasks across your systems, not just answer questions.',
              items: [
                'Automate multi-step work',
                'Read and update your business systems',
                'Hand over to people when needed',
              ],
            },
            {
              title: 'Engage · AI Chatbot',
              description:
                'Personalised conversations with customers and staff, any time of day.',
              items: [
                'Web chat, email and social media',
                'Answers from your own knowledge',
                'Consistent, on-brand replies',
              ],
            },
            {
              title: 'Run locally · Edge LLM',
              description:
                'Language models that run on your own hardware, close to where the work happens.',
              items: [
                'Keep sensitive data in-house',
                'Fast responses with low latency',
                'Works where connectivity is limited',
              ],
            },
          ],
        },
        {
          title: 'What you gain',
          cards: [
            {
              title: 'Automate complex tasks',
              description:
                'Free your team from repetitive processes and let AI handle them with precision.',
            },
            {
              title: 'Eyes on every camera',
              description: 'Vision AI watches around the clock and flags what matters, as it happens.',
            },
            {
              title: 'Personalised experiences',
              description:
                'Engage customers with tailored responses across chat, email and social media.',
            },
            {
              title: 'Integrate seamlessly',
              description:
                'Connect AI to your cameras, CRM, ERP, social media and workflow systems.',
            },
            {
              title: 'Actionable insights',
              description:
                'Use AI’s predictive analytics to make data-driven decisions faster.',
            },
            {
              title: 'Scale without limits',
              description:
                'Expand capability instantly without hiring additional manpower.',
            },
          ],
        },
        {
          layout: 'catalog',
          title: 'AI systems we build',
          description: 'A few examples. There are many more.',
          cards: [
            {
              title: 'Moving object · Site safety monitoring',
              description:
                'Track people and vehicles, and alert supervisors when someone enters a restricted zone.',
            },
            {
              title: 'Moving object · People and vehicle counting',
              description:
                'Count and track traffic at entrances, car parks and loading bays to plan staff and space.',
            },
            {
              title: 'Still object · Visual inspection',
              description: 'Check products, parts and assets for defects, damage or missing items.',
            },
            {
              title: 'Image · Photo and document recognition',
              description:
                'Classify photos and read labels, codes and forms, then pass the data to your systems.',
            },
            {
              title: 'Customer service · Customer service chatbot',
              description:
                'Answer enquiries instantly, around the clock, and pass complex cases to your team.',
            },
            {
              title: 'Human resources · HR assistant',
              description: 'Handle leave, policy and onboarding questions, and submit requests for staff.',
            },
            {
              title: 'Real estate · Property listing assistant',
              description: 'Match buyers and tenants to listings and book viewings automatically.',
            },
            {
              title: 'Insurance · Insurance advisor',
              description: 'Explain policies, compare options and guide customers to the right cover.',
            },
            {
              title: 'Marketing · Social media responder',
              description:
                'Reply to messages and comments across multiple platforms in your brand voice.',
            },
          ],
          note: 'If a task involves watching, checking, reading or replying, and it repeats every day, AI can probably help.',
        },
        {
          layout: 'steps',
          title: 'From idea to a working AI system',
          description:
            'We work with you at every step, from the first conversation to launch and beyond.',
          cards: [
            {
              title: 'Discover',
              description:
                'Agree the tasks, the cameras and data sources, and the channels to use.',
            },
            {
              title: 'Build and train',
              description:
                'We twin your experts’ know-how into the AI and connect it to your systems.',
            },
            {
              title: 'Deploy and improve',
              description:
                'Launch, measure and refine the system together with your team.',
            },
          ],
        },
      ]}
      related={[
        { title: 'DocKITA® AI Workflow Management', href: '/docKITA' },
        { title: 'Physical AI', href: '/physical-ai' },
        { title: 'Secure Port Access (KUROKO)', href: '/cyber-security' },
      ]}
      closingTitle="Let AI see, understand and act for you"
      closingText="Tell us what you want to automate."
      closingAction="Request a Demo"
    />
  );
}
