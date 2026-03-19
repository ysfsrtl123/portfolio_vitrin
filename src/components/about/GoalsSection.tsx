import { useTranslations } from 'next-intl';

export default function GoalsSection() {
  const t = useTranslations('AboutPage.goals');

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/30 p-8 rounded-3xl">
        <h3 className="text-2xl font-bold mb-4 text-blue-800 dark:text-blue-300">{t('lifeTitle')}</h3>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{t('lifeDesc')}</p>
      </div>
      <div className="bg-green-50 dark:bg-green-900/10 border border-green-100 dark:border-green-900/30 p-8 rounded-3xl">
        <h3 className="text-2xl font-bold mb-4 text-green-800 dark:text-green-300">{t('careerTitle')}</h3>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{t('careerDesc')}</p>
      </div>
    </div>
  );
}