"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";

export default function LanguageSwitcher() {
  const pathname = usePathname();

  // Mevcut URL'deki dili değiştirip yeni URL'yi döndüren yardımcı fonksiyon
  const redirectedPathName = (locale: string) => {
    if (!pathname) return "/";
    const segments = pathname.split("/");
    segments[1] = locale;
    return segments.join("/");
  };

  return (
    <div className="flex items-center gap-3 text-sm font-semibold text-gray-500 dark:text-gray-400">
      <Link href={redirectedPathName("tr")} className="hover:text-black dark:hover:text-white transition-colors">TR</Link>
      <span className="opacity-30">|</span>
      <Link href={redirectedPathName("en")} className="hover:text-black dark:hover:text-white transition-colors">EN</Link>
      <span className="opacity-30">|</span>
      <Link href={redirectedPathName("de")} className="hover:text-black dark:hover:text-white transition-colors">DE</Link>
    </div>
  );
}