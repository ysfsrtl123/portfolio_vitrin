import { useTranslations } from 'next-intl';

export default function FreelanceSection() {
  const t = useTranslations('FreelanceSection');

  return (
    <section className="w-full max-w-5xl mx-auto py-12 px-4">
      <div className="relative bg-gradient-to-br from-green-50 to-emerald-100 dark:from-green-900/20 dark:to-emerald-900/10 border border-green-200 dark:border-green-800/50 rounded-3xl p-8 md:p-12 overflow-hidden shadow-sm flex flex-col md:flex-row items-center justify-between gap-8">
        
        {/* Arka Plan Süslemesi */}
        <div className="absolute -right-10 -top-10 opacity-10 dark:opacity-5 pointer-events-none">
          <svg width="200" height="200" viewBox="0 0 24 24" fill="currentColor">
            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16zM12 22l-9-5V7l9 5l9-5v10l-9 5z" />
          </svg>
        </div>

        <div className="flex-1 relative z-10">
          {/* Canlı / Müsait Rozeti */}
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-400 rounded-full text-sm font-bold mb-6 border border-green-300 dark:border-green-700">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
            </span>
            {t('badge')}
          </div>

          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4 text-gray-900 dark:text-white">
            {t('title')}
          </h2>
          <p className="text-lg text-gray-700 dark:text-gray-300 max-w-2xl leading-relaxed">
            {t('description')}
          </p>
        </div>

        {/* Profil Linkleri Butonları */}
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto shrink-0 relative z-10">
          {/* Upwork Butonu */}
          <a 
            href="https://www.upwork.com/freelancers/~018e88a3509890fa0d" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-6 py-3 bg-[#14a800] hover:bg-[#108a00] text-white font-bold rounded-xl transition-colors shadow-lg shadow-green-600/20"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M17.48,5.92A4.27,4.27,0,0,0,14,7.84a7.86,7.86,0,0,0-1.8,5.19,6.58,6.58,0,0,1-1.39-3.83V5.57H8.56v5.82a2.38,2.38,0,0,1-2.38,2.38,2.38,2.38,0,0,1-2.38-2.38V5.57H1.54v5.82a4.65,4.65,0,0,0,4.64,4.64A4.65,4.65,0,0,0,10.82,11.4v.37a8.65,8.65,0,0,1,1.91,5.28h2.38a6.39,6.39,0,0,0-1.63-4.22A5.5,5.5,0,0,1,17.48,15.6c2.68,0,4.86-2.18,4.86-4.86S20.16,5.92,17.48,5.92Zm0,7.39a2.53,2.53,0,1,1,2.53-2.53A2.53,2.53,0,0,1,17.48,13.31Z"/></svg>
            {t('upworkBtn')}
          </a>

          {/* Bionluk Butonu */}
          <a 
            href="https://bionluk.com/yusufsrtl1235" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-6 py-3 bg-[#ff385c] hover:bg-[#e31c5f] text-white font-bold rounded-xl transition-colors shadow-lg shadow-red-600/20"
          >
            {t('bionlukBtn')}
          </a>
        </div>

      </div>
    </section>
  );
}