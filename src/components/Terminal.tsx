"use client";

import { useState, useEffect, useRef } from 'react';
import { useTheme } from 'next-themes';
import { useRouter } from 'next/navigation';
import { useTranslations,useLocale } from 'next-intl';

export default function Terminal() {
  const t = useTranslations('Terminal'); 
  const locale = useLocale();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<{ command: string; output: string | React.ReactNode }[]>([]);
  
  const { theme, setTheme } = useTheme();
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  // Terminal ilk açıldığında karşılama mesajını bas
  useEffect(() => {
    if (history.length === 0) {
      setHistory([{ command: '', output: t('welcome') }]);
    }
  }, [t, history.length]);

  
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  // Terminal açıldığında otomatik olarak imleci (focus) input'a konumlandır
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    let output: string | React.ReactNode = '';

    switch (cmd) {
      case 'help':
        output = t('help');
        break;
      case 'about':
       output = t('about');
        router.push(`/${locale}/about`); 
        setTimeout(() => setIsOpen(false), 1000); 
        break;
      case 'projects':
        output = t('projects');
        router.push('/#projects');
        setTimeout(() => setIsOpen(false), 500);
        break;
      case 'contact':
        output = t('contact');
        router.push('/#contact');
        setTimeout(() => setIsOpen(false), 500);
        break;
      case 'theme':
        const newTheme = theme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
        // Değişkeni (newTheme) çeviri dosyasına gönderiyoruz
        output = t('themeChange', { newTheme }); 
        break;
      case 'clear':
        setHistory([]);
        setInput('');
        return;
      case 'sudo':
        output = t('sudo');
        break;
      case '':
        output = '';
        break;
      default:
        // Bilinmeyen komutu çeviri dosyasına gönderiyoruz
        output = t('notFound', { cmd });
    }

    setHistory((prev) => [...prev, { command: `guest@yusuf-portfolio:~$ ${cmd}`, output }]);
    setInput('');
  };

  // Terminal kapalıysa hiçbir şey render etme
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4" 
      onClick={() => setIsOpen(false)}
    >
      <div 
        className="w-full max-w-2xl bg-[#1e1e1e] text-[#00ff00] font-mono p-5 rounded-xl shadow-2xl overflow-hidden flex flex-col h-[400px] border border-gray-700" 
        onClick={(e) => e.stopPropagation()}
      >
        {/* Terminal Üst Bar */}
        <div className="flex items-center justify-between mb-4 border-b border-gray-700 pb-2 select-none">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500 cursor-pointer" onClick={() => setIsOpen(false)}></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <span className="text-gray-400 text-sm tracking-widest">bash</span>
          <div className="w-3 h-3"></div>
        </div>
        
        {/* Terminal Ekranı */}
        <div className="flex-1 overflow-y-auto space-y-3 text-sm flex flex-col scrollbar-thin scrollbar-thumb-gray-700">
          {history.map((item, index) => (
            <div key={index}>
              {item.command && <div className="text-white mb-1">{item.command}</div>}
              <div className="text-[#00ff00]">{item.output}</div>
            </div>
          ))}
          
          <form onSubmit={handleCommand} className="mt-2 flex items-center">
            <span className="mr-2 text-white">guest@yourname-portfolio:~$</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 bg-transparent outline-none text-[#00ff00] font-mono caret-white"
              autoComplete="off"
              spellCheck="false"
            />
          </form>
        </div>
      </div>
    </div>
  );
}