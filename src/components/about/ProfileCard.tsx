import { useTranslations } from 'next-intl';

export default function ProfileCard({ locale }: { locale: string }) {
  const t = useTranslations('AboutPage.profile');

  return (
    <aside className="w-full lg:w-1/3 flex-shrink-0">
      <div className="sticky top-24 bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-3xl p-6 shadow-sm">
        <div className="w-full aspect-square rounded-2xl overflow-hidden mb-6 border border-gray-100 dark:border-gray-800 bg-gray-100 dark:bg-gray-900">
          <img src="/placeholder-profile.jpg" alt="John Doe" className="w-full h-full object-cover" />
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight mb-1">John Doe</h1>
        <p className="text-gray-500 dark:text-gray-400 font-medium mb-6">Full-Stack Software Engineer</p>
        <div className="space-y-4 text-sm border-t border-gray-100 dark:border-gray-800 pt-6">
          <div className="flex justify-between items-center">
            <span className="text-gray-500">{t('phone')}</span>
            <span className="font-semibold">+1 234 567 89 00</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-500">{t('dob')}</span>
            <span className="font-semibold">01.01.1990</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-500">{t('location')}</span>
            <span className="font-semibold text-right">City, Country<br/><span className="text-xs text-green-600 dark:text-green-400">(Willing to relocate)</span></span>
          </div>
        </div>
        <a href={`/cv-${locale}.pdf`} download className="mt-8 w-full block text-center py-3 bg-black dark:bg-white text-white dark:text-black font-bold rounded-xl hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors">
          {locale === 'tr' ? 'CV İndir' : locale === 'de' ? 'Lebenslauf Herunterladen' : 'Download CV'}
        </a>
      </div>
    </aside>
  );
}