import Link from "next/link";
import ThemeSwitcher from "./ThemeSwitcher";
import LanguageSwitcher from "./LanguageSwitcher";
import { useTranslations } from 'next-intl';

export default function Navbar() {
  // Çevirileri çağırıyoruz
  const t = useTranslations('Navbar');

  return (
    <header className="w-full border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-950/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        
        <Link href="/" className="font-bold text-xl tracking-tighter hover:opacity-80 transition-opacity">
          &lt;DevPortfolio /&gt;
        </Link>
        
        <div className="flex items-center gap-6">
          <nav className="hidden md:flex gap-6 text-sm font-medium text-gray-600 dark:text-gray-300">
            {/* Statik yazıları t('...') ile değiştirdik */}
            <Link href="#projects" className="hover:text-black dark:hover:text-white transition-colors">{t('projects')}</Link>
            <Link href="#documents" className="hover:text-black dark:hover:text-white transition-colors">{t('documents')}</Link>
            <Link href="#media" className="hover:text-black dark:hover:text-white transition-colors">{t('media')}</Link>
          </nav>
          
          <div className="flex items-center gap-4 border-l border-gray-200 dark:border-gray-800 pl-4">
            <kbd className="hidden md:flex items-center gap-1 px-2 py-1 bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-md text-xs text-gray-500 font-mono select-none">
              <span className="text-[10px]">CTRL</span> K
            </kbd>
            <LanguageSwitcher />
            <ThemeSwitcher />
          </div>
        </div>

      </div>
    </header>
  );
}