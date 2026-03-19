import { MDXRemote } from 'next-mdx-remote/rsc';
import fs from 'fs';
import path from 'path';
import { notFound } from 'next/navigation';
import { projectsData } from '@/src/data';
import ProjectHeader from '@/src/components/projects/ProjectHeader';

// DİNAMİK SEO (Açık Kaynak Şablonuna Uygun)
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = projectsData.find(p => p.id === id);
  if (!project) return { title: 'Project Not Found' };

  return {
    title: project.title,
    description: `Detailed case study and technical breakdown for ${project.title}.`,
    openGraph: {
      images: [project.imageUrl || '/og-image.png'],
    },
  };
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ id: string, locale: string }> }) {
  const { id, locale } = await params;

  const project = projectsData.find(p => p.id === id);
  if (!project) notFound();

  const filePath = path.join(process.cwd(), 'src', 'content', 'projects', locale, `${id}.mdx`);
  let fileContent = '';
  try {
    fileContent = fs.readFileSync(filePath, 'utf8');
  } catch (error) {
    fileContent = locale === 'tr' 
      ? '\nBu proje için detaylı bir case study hazırlanmaktadır...\n'
      : '\nA detailed case study for this project is currently being prepared...\n';
  }

  return (
    <main className="max-w-4xl mx-auto py-10 px-4 min-h-[calc(100vh-4rem)]">
      
      {/* UI Bileşeni */}
      <ProjectHeader project={project} locale={locale} />
      
      {/* MDX Makale Kısmı */}
      <article className="prose prose-lg dark:prose-invert prose-blue max-w-none pb-20 border-b border-gray-200 dark:border-gray-800">
        <MDXRemote source={fileContent} />
      </article>

    </main>
  );
}