import { useTranslations, useLocale } from 'next-intl';
import { projectsData, documentsData } from '../data/index';
import Link from 'next/link';

export default function FeaturedSection() {
  const t = useTranslations('FeaturedSection');
  const locale = useLocale();

  const featuredProjects = projectsData.filter((p) => p.isFeatured);
  const featuredDocs = documentsData.filter((d) => d.isFeatured);

  return (
    <section className="w-full max-w-5xl mx-auto py-20 px-4 border-t border-gray-200 dark:border-gray-800">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        <div id="projects" className="flex flex-col gap-6">
          <h2 className="text-2xl font-bold tracking-tight">{t('projectsTitle')}</h2>
          <div className="flex flex-col gap-4">
            {featuredProjects.map((project) => (
              <div 
                key={project.id} 
                className="group p-6 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-600 transition-colors"
              >
                <h3 className="text-xl font-semibold mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                  {project.shortDescription[locale as 'tr' | 'en' | 'de']}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.techStack.slice(0, 3).map((tech) => (
                    <span key={tech} className="text-xs font-medium px-2 py-1 bg-white dark:bg-gray-800 rounded text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700">
                      {tech}
                    </span>
                  ))}
                </div>
                <Link href={`/${locale}/projects/${project.id}`} className="text-sm font-semibold text-black dark:text-white underline decoration-gray-300 dark:decoration-gray-700 underline-offset-4 hover:decoration-black dark:hover:decoration-white transition-colors">
                  {t('viewDetails')} &rarr;
                </Link>
              </div>
            ))}
          </div>
        </div>

        <div id="documents" className="flex flex-col gap-6">
          <h2 className="text-2xl font-bold tracking-tight">{t('docsTitle')}</h2>
          <div className="flex flex-col gap-4">
            {featuredDocs.map((doc) => (
              <a 
                key={doc.id} 
                href={doc.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 p-6 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-600 transition-colors group"
              >
                <div className="p-3 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 shrink-0 text-2xl">
                  📄
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {doc.title[locale as 'tr' | 'en' | 'de']}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {doc.issuer} • {doc.date}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}