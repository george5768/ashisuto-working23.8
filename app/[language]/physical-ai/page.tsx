import PhysicalAiPage from '@/app/components/PhysicalAiPage';

export default async function PhysicalAiRoute({
  params,
}: {
  params: Promise<{ language: string }>;
}) {
  const { language } = await params;
  return <PhysicalAiPage language={language} />;
}
