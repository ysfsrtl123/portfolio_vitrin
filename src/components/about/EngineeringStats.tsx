import { useTranslations } from 'next-intl';

export default function EngineeringStats() {
  const t = useTranslations('AboutPage.engineering');

  return (
    <div className="bg-gray-900 text-white p-8 md:p-10 rounded-3xl shadow-2xl relative overflow-hidden">
      <div className="relative z-10">
        <h3 className="text-3xl font-extrabold mb-2 text-[#00ff00]">{t('title')}</h3>
        <p className="text-gray-400 text-lg mb-8 border-b border-gray-800 pb-6">{t('subtitle')}</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="flex flex-col gap-2">
            <h4 className="text-xl font-bold text-white flex items-center gap-2">📁 {t('metric1Title')}</h4>
            <p className="text-gray-400 leading-relaxed">{t('metric1Desc')}</p>
          </div>
          <div className="flex flex-col gap-2">
            <h4 className="text-xl font-bold text-white flex items-center gap-2">⚡ {t('metric2Title')}</h4>
            <p className="text-gray-400 leading-relaxed">{t('metric2Desc')}</p>
          </div>
          <div className="flex flex-col gap-2">
            <h4 className="text-xl font-bold text-white flex items-center gap-2">🤖 {t('metric3Title')}</h4>
            <p className="text-gray-400 leading-relaxed">{t('metric3Desc')}</p>
          </div>
          <div className="flex flex-col gap-2">
            <h4 className="text-xl font-bold text-white flex items-center gap-2">🛡️ {t('metric4Title')}</h4>
            <p className="text-gray-400 leading-relaxed">{t('metric4Desc')}</p>
          </div>
        </div>
      </div>
    </div>
  );
}