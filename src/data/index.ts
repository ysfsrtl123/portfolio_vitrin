import { Project, Document } from '../types';

export const projectsData: Project[] = [
  {
    id: 'project-alpha',
    title: 'Project Alpha (Enterprise SaaS)',
    shortDescription: {
      tr: 'Full-stack mimari ile geliştirilmiş, rate limiting ve kod optimizasyonu odaklı kurumsal SaaS uygulaması.',
      en: 'An enterprise SaaS application developed with full-stack architecture, focusing on rate limiting and code optimization.',
      de: 'Eine mit Full-Stack-Architektur entwickelte Enterprise-SaaS-Anwendung mit Fokus auf Rate Limiting und Code-Optimierung.'
    },
    techStack: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Docker'],
    liveUrl: 'https://your-live-demo-link.com',
    githubUrl: 'https://github.com/your-username/project-alpha',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop', 
    isFeatured: true,
  },
  {
    id: 'ecommerce-platform',
    title: 'Next-Gen E-Commerce Platform',
    shortDescription: {
      tr: 'Yeni Nesil C2C Güvenli Ticaret, FinTech ve Sosyal Ağ Ekosistemi.',
      en: 'Next-Generation C2C Secure Commerce, FinTech, and Social Network Ecosystem.',
      de: 'Next-Generation C2C Secure Commerce, FinTech und Social-Network-Ökosystem.'
    },
    techStack: ['Python', 'JavaScript', 'Django', 'React', 'PostgreSQL', 'Redis'],
    imageUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1000&auto=format&fit=crop', 
    liveUrl: 'https://your-ecommerce-demo.com',
    githubUrl: 'https://github.com/your-username/ecommerce-platform',
    isFeatured: true,
  },
  {
    id: 'dev-portfolio',
    title: 'Interactive Developer Portfolio',
    shortDescription: {
      tr: 'Çok dilli (i18n), karanlık mod destekli ve gizli hacker terminali barındıran modern Next.js portfolyosu.',
      en: 'Modern Next.js portfolio featuring multi-language support (i18n), dark mode, and a hidden hacker terminal.',
      de: 'Modernes Next.js-Portfolio mit Mehrsprachigkeit (i18n), Dark Mode und einem versteckten Hacker-Terminal.'
    },
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'next-intl', 'MDX'],
    imageUrl: 'https://images.unsplash.com/photo-1555099962-4199c345e5dd?q=80&w=1000&auto=format&fit=crop',
    liveUrl: 'https://your-portfolio-link.vercel.app',
    githubUrl: 'https://github.com/your-username/portfolio-repo',
    isFeatured: true,
  }
];

export const documentsData: Document[] = [
  {
    id: 'professional-certification',
    title: {
      tr: 'Üniversite Denklik / Profesyonel Sertifika',
      en: 'Degree Equivalence / Professional Certificate',
      de: 'Anerkennung / Professionelles Zertifikat'
    },
    issuer: 'Official Authority / Institution',
    date: '2024',
    fileUrl: '/placeholder-doc.pdf', // Users will replace this with their own PDF in the public folder
    isFeatured: true,
  },
  {
    id: 'language-certificate',
    title: {
      tr: 'Yabancı Dil Sertifikası (Örn: B2/C1)',
      en: 'Language Proficiency Certificate (e.g., B2/C1)',
      de: 'Sprachzertifikat (z.B. B2/C1)'
    },
    issuer: 'Language Institute',
    date: '2024',
    fileUrl: '/placeholder-doc.pdf', // Users will replace this with their own PDF in the public folder
    isFeatured: true,
  }
];