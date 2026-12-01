import SourceSolutionLayout from '@/app/components/SourceSolutionLayout';

export default async function SecurePortAccessPage({
  params,
}: {
  params: Promise<{ language: string }>;
}) {
  const { language } = await params;

  return (
    <SourceSolutionLayout
      language={language}
      category="Cyber Security · KUROKO"
      title="Remote access with no open ports"
      description="KUROKO connects your engineers to remote servers, equipment and sites using our patented Secure Port Access method. No ports are opened, so there is nothing for attackers to find. Just install the app, and manage every site from one web console."
      primaryAction="Talk to us about KUROKO"
      secondaryAction={{ label: 'See how it works', href: '#how-it-works' }}
      stats={[
        { value: '0', label: 'open ports' },
        { value: 'No', label: 'global IP needed' },
        { value: '3 steps', label: 'to get started' },
      ]}
      sections={[
        {
          layout: 'comparison',
          title: 'Every open port is an open door',
          description:
            'Conventional remote access, such as VPN, opens ports to the outside. Attackers scan for those ports, find your systems and target their vulnerabilities.',
          cards: [
            { title: 'Conventional remote access (VPN, etc.)', description: 'Visible and always on' },
            { title: 'KUROKO Secure Port Access', description: 'Hidden and on demand' },
          ],
        },
        {
          id: 'how-it-works',
          layout: 'steps',
          title: 'Secure Port Access in three moves',
          description:
            'A proprietary connection method that lets you reach field devices while removing the risk of unauthorised outside access.',
          cards: [
            {
              title: '1 · Install · Install KUROKO Apps',
              description:
                'Install the app on a Windows or Linux machine at the site. No special equipment and no global IP address.',
              items: ['No firewall changes to open ports', 'Works with existing networks'],
            },
            {
              title: '2 · Connect · Tunnel opens from inside',
              description:
                'When you need access, an encrypted tunnel is made from the inside out, only on demand.',
              items: ['No ports exposed to the outside', 'No response to port scans'],
            },
            {
              title: '3 · Close · Shuts off automatically',
              description:
                'The connection closes when the work is done, with a timer as a safety net.',
              items: ['No constant connections', 'Every session logged'],
            },
          ],
        },
        {
          layout: 'feature',
          title: 'Why “KUROKO”?',
          description:
            'In Japanese theatre, a kuroko is the stagehand dressed in black who helps the performance while staying invisible. KUROKO does the same for your remote connections.',
          items: [
            'Patented technology',
            'Invisible to port scans',
            'Windows and Linux',
            'No limit on nodes',
          ],
        },
        {
          title: 'Exceptional security, astonishing convenience',
          cards: [
            {
              title: 'No open ports',
              description:
                'Your systems do not respond to port scans, so they cannot be targeted for attack in the first place.',
            },
            {
              title: 'On demand, auto shut-off',
              description:
                'Connections open only when needed and close automatically with the timer function.',
            },
            {
              title: 'One web console',
              description:
                'Manage connections to many sites and devices centrally, with no limit on the number of nodes.',
            },
            {
              title: 'No global IP address',
              description:
                'Connect to any remote destination, even equipment without a global IP address.',
            },
            {
              title: 'VPN wrapping',
              description:
                'Wrap your existing VPN inside Secure Port Access, so the VPN port is never exposed, even while a VPN fix is pending.',
            },
            {
              title: 'Safe multi-vendor access',
              description:
                'Give each maintenance company its own account and access rules, without them interfering with each other.',
            },
          ],
        },
        {
          layout: 'catalog',
          title: 'Everything you need to manage remote access',
          cards: [
            {
              title: 'Remote access · Connection control',
              description: 'Decide who connects, to what, and for how long.',
              items: [
                'Connection source restriction',
                'Connection timer and history',
                'Random port, direct and HTTP/HTTPS access',
              ],
            },
            {
              title: 'Monitoring · Device health',
              description: 'Know at a glance which devices are running.',
              items: [
                'Active / inactive monitoring',
                'Email notifications',
                'Startup status monitoring and restart',
              ],
            },
            {
              title: 'Files · File management',
              description: 'Move files to and from remote devices securely.',
              items: ['File upload and download', 'Automatic file upload', 'Dedicated connection server'],
            },
            {
              title: 'Access · Group management',
              description: 'Organise users and devices by team, site or vendor.',
              items: [
                'Group management',
                'Group permission management',
                'Separate accounts per company',
              ],
            },
            {
              title: 'Compatibility · Works with what you have',
              description: 'Use alongside your current tools and protocols.',
              items: ['SSH, VPN and existing services', 'Windows and Linux', 'No limit on number of nodes'],
            },
            {
              title: 'Integration · API',
              description: 'Control KUROKO from your own systems.',
              items: ['Published API', 'Automate connections', 'Fit into your workflows'],
            },
          ],
        },
        {
          layout: 'catalog',
          title: 'Where KUROKO helps',
          description: 'A few examples. There are many more.',
          cards: [
            {
              title: 'IT · Remote server maintenance',
              description:
                'IT teams and system vendors fix problems on servers and equipment at remote locations without travelling.',
            },
            {
              title: 'Manufacturing · Factory and plant systems',
              description:
                'Check, operate and maintain control systems in factories and power plants, even where security policies are strict.',
            },
            {
              title: 'Buildings · Building energy management',
              description:
                'Maintain building energy systems and collect data from many buildings, without visiting each control room.',
            },
            {
              title: 'Healthcare · Hospital equipment',
              description:
                'Give each system vendor secure access to medical systems, while the hospital manages logs and rules centrally.',
            },
            {
              title: 'Marine · Ships at sea',
              description:
                'Connect to onboard equipment over satellite internet, without opening any external ports.',
            },
            {
              title: 'Infrastructure · Remote facility monitoring',
              description:
                'Monitor and control equipment, such as air conditioning in remote control rooms, from head office.',
            },
          ],
          note: 'If engineers have to travel to a site just to check or fix a system, KUROKO can probably help.',
        },
        {
          layout: 'steps',
          title: 'Up and running in 3 easy steps',
          description: 'No special equipment, no port changes, no high costs.',
          cards: [
            {
              title: 'Get your account',
              description: 'We issue your tenant account (first time only).',
            },
            {
              title: 'Install KUROKO Apps',
              description: 'Log in to the management screen, then download and install the app.',
            },
            {
              title: 'Connect',
              description: 'Start a secure remote connection using the details shown.',
            },
          ],
        },
      ]}
      related={[
        { title: 'Domain Twin™', href: '/ai-prediction-optimization' },
        { title: 'DocKITA® AI Workflow Management', href: '/docKITA' },
        { title: 'AI Application Customization', href: '/ai-application-customize' },
      ]}
      closingTitle="Close the door on open ports"
      closingText="Tell us what you want to automate."
      closingAction="Request a Demo"
    />
  );
}
