import ReferencePage from '@/app/components/ReferencePage';

export default async function Page({ params }: { params: Promise<{ language: string }> }) {
  const { language } = await params;
  return <ReferencePage name="secure-port-access" language={language} />;
}
