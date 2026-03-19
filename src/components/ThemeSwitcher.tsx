"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Next.js hydration uyumsuzluğunu önlemek için component mount olana kadar bekliyoruz
  useEffect(() => setMounted(true), []);

  if (!mounted) return <div className="w-8 h-8" />; // Sayfa yüklenirken kaymayı önler

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-lg"
      aria-label="Temayı Değiştir"
    >
      {theme === "dark" ? "🌞" : "🌙"}
    </button>
  );
}