import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import FeaturedSection from '@/src/components/FeaturedSection';
import MediaSection from '@/src/components/MediaSection';
import Footer from "@/src/components/Footer";
import ContactSection from '@/src/components/ContactSection';
import Terminal from "@/src/components/Terminal";
import FreelanceSection from '@/src/components/FreelanceSection';

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const t = await getTranslations('HomePage');
  const { locale } = await params;

  // Yeteneklerimizi küçük etiketler halinde göstermek için bir dizi
  const technologies = [
    "Python", "TypeScript", "Node.js", "Next.js", 
    "Django", "FastAPI", "React", "Tailwind CSS", 
    "MySQL", "MSSQL", "RESTful APIs","Docker", "Git", "CI/CD"
  ];

  return (
    <main className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] px-4">
      <section className="w-full max-w-5xl mx-auto flex flex-col items-start justify-center py-20 animate-in fade-in slide-in-from-bottom-8 duration-1000">
        
        <span className="text-lg md:text-xl font-medium text-gray-500 dark:text-gray-400 mb-4">
          {t('greeting')}
        </span>
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-black dark:text-white mb-6">
          {t('title')}<span className="text-blue-600 dark:text-blue-500">.</span>
        </h1>
        
        <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mb-10 leading-relaxed">
          {t('description')}
        </p>

        {/* Butonlar Grubu */}
        <div className="flex flex-wrap items-center gap-4 mb-16">
          <Link 
            href="#projects" 
            className="px-6 py-3 bg-black dark:bg-white text-white dark:text-black font-semibold rounded-lg hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors"
          >
            {t('primaryBtn')}
          </Link>

          {/* YENİ EKLENEN: Neden Ben Butonu (Dikkat Çekici Mavi Renkte) */}
          <Link 
            href={`/${locale}/about`} 
            className="px-6 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/30 flex items-center gap-2"
          >
            🚀 {locale === 'tr' ? 'Neden Ben?' : locale === 'de' ? 'Warum Ich?' : 'Why Hire Me?'}
          </Link>
          
          <Link 
            href="#contact" 
            className="px-6 py-3 bg-transparent border border-gray-300 dark:border-gray-700 text-black dark:text-white font-semibold rounded-lg hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors"
          >
            {t('secondaryBtn')}
          </Link>
          
          {/* CV İndirme Butonu (Hiyerarşiyi bozmamak için şeffaf yapıldı) */}
          <a 
            href={`/cv-${locale}.pdf`}
            download={`cv-${locale.toUpperCase()}.pdf`}
            className="flex items-center gap-2 px-6 py-3 bg-transparent border border-gray-300 dark:border-gray-700 text-black dark:text-white font-semibold rounded-lg hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
            {t('downloadCV')}
          </a>
        </div>

        {/* Teknoloji Etiketleri */}
        <div className="flex flex-col gap-3">
          <span className="text-sm font-semibold text-gray-400 uppercase tracking-wider">
            {t('techStack')}
          </span>
          <div className="flex flex-wrap gap-2">
            {technologies.map((tech) => (
              <span 
                key={tech} 
                className="px-3 py-1.5 text-sm font-medium bg-gray-100 dark:bg-gray-800/50 text-gray-800 dark:text-gray-200 rounded-md border border-gray-200 dark:border-gray-800"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

      </section>
      
      {/* Alt Bölümler */}
      <FeaturedSection />
      <FreelanceSection />
      <MediaSection />
      <ContactSection />
      <Footer />
      <Terminal />
    </main>
  );
}