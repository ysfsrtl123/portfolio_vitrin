import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import ProfileCard from '@/src/components/about/ProfileCard';
import GoalsSection from '@/src/components/about/GoalsSection';
import EngineeringStats from '@/src/components/about/EngineeringStats';

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations('AboutPage');

  return (
    <main className="max-w-6xl mx-auto py-12 px-4 min-h-[calc(100vh-4rem)]">
      <div className="mb-8">
        <Link href="/" className="text-sm font-medium text-gray-500 hover:text-black dark:hover:text-white transition-colors inline-block">
          &larr; {locale === 'tr' ? 'Ana Sayfaya Dön' : locale === 'de' ? 'Zurück zur Startseite' : 'Back to Home'}
        </Link>
      </div>

      <div className="flex flex-col lg:flex-row gap-10">
        {/* Sol Sütun */}
        <ProfileCard locale={locale} />

        {/* Sağ Sütun */}
        <div className="w-full lg:w-2/3 flex flex-col gap-10">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">{t('title')}</h2>
          <GoalsSection />
          <EngineeringStats />
        </div>
      </div>
    </main>
  );
}