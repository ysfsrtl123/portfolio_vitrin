import { getTranslations } from 'next-intl/server';

async function getGithubRepos() {
  const githubUsername = process.env.NEXT_PUBLIC_GITHUB_USERNAME || 'vercel';
  
  try {
    const res = await fetch(`https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=4`, {
      next: { revalidate: 3600 } 
    });
    if (!res.ok) return [];
    return res.json();
  } catch (error) {
    console.error("GitHub fetch error:", error);
    return [];
  }
}

async function getYoutubeVideos() {
  const channelId = process.env.NEXT_PUBLIC_YOUTUBE_CHANNEL_ID || 'UCoRDUgvhc0owfFAX46VYdOw';
  
  try {
    const res = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`, {
      next: { revalidate: 3600 }
    });
    if (!res.ok) return [];
    const data = await res.json();
    return data.items ? data.items.slice(0, 2) : []; 
  } catch (error) {
    console.error("YouTube fetch error:", error);
    return [];
  }
}

export default async function MediaSection() {
  const t = await getTranslations('MediaSection');
  const [repos, videos] = await Promise.all([getGithubRepos(), getYoutubeVideos()]);

  return (
    <section id="media" className="w-full max-w-5xl mx-auto py-20 px-4 border-t border-gray-200 dark:border-gray-800">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        <div className="flex flex-col gap-6">
          <h2 className="text-2xl font-bold tracking-tight flex items-center gap-2">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
            {t('githubTitle')}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {repos.map((repo: any) => (
              <a key={repo.id} href={repo.html_url} target="_blank" rel="noopener noreferrer" className="p-4 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-600 transition-colors group flex flex-col justify-between h-full">
                <div>
                  <h3 className="font-semibold text-lg group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors truncate">{repo.name}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">{repo.description || "No description provided."}</p>
                </div>
                <div className="mt-4 flex items-center justify-between text-xs text-gray-500 font-medium">
                  <span className="flex items-center gap-1">⭐ {repo.stargazers_count}</span>
                  <span>{repo.language || "Code"}</span>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <h2 className="text-2xl font-bold tracking-tight flex items-center gap-2">
            <svg className="w-6 h-6 text-red-600" fill="currentColor" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg>
            {t('youtubeTitle')}
          </h2>
          <div className="flex flex-col gap-4">
            {videos.map((video: any) => (
              <a key={video.guid} href={video.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-600 transition-colors group">
                <img src={video.thumbnail} alt={video.title} className="w-32 h-20 object-cover rounded-md" />
                <div className="flex flex-col">
                  <h3 className="font-semibold text-sm group-hover:text-red-600 transition-colors line-clamp-2">{video.title}</h3>
                  <span className="text-xs text-gray-500 mt-2">{t('watchVideo')} &rarr;</span>
                </div>
              </a>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}