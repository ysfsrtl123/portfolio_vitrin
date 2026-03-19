"use client";

import { useState, useRef } from 'react';
import { useTranslations } from 'next-intl';
import emailjs from '@emailjs/browser';

export default function ContactSection() {
  const t = useTranslations('Contact');
  const form = useRef<HTMLFormElement>(null);
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.current) return;

    setIsSubmitting(true);
    setStatus('idle');

    
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    
    if (!serviceId || !templateId || !publicKey) {
      console.error("EmailJS configuration is missing. Please check your .env.local file.");
      setStatus('error');
      setIsSubmitting(false);
      return;
    }

    emailjs.sendForm(
      serviceId, 
      templateId, 
      form.current, 
      publicKey
    )
    .then(() => {
        setStatus('success');
        form.current?.reset();
    })
    .catch((error) => {
        console.error("EmailJS Error:", error);
        setStatus('error');
    })
    .finally(() => {
        setIsSubmitting(false);
    });
  };

  return (
    <section id="contact" className="w-full max-w-3xl mx-auto py-20 px-4">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold tracking-tight mb-4">{t('title')}</h2>
        <p className="text-gray-600 dark:text-gray-400">{t('description')}</p>
      </div>

      <div className="bg-gray-50 dark:bg-white/5 p-8 rounded-2xl border border-gray-100 dark:border-gray-800">
        <form ref={form} onSubmit={sendEmail} className="flex flex-col gap-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                {t('namePlaceholder')} {/* Label'ı da dille uyumlu yaptık */}
              </label>
              <input type="text" name="name" id="name" required placeholder={t('namePlaceholder')} className="px-4 py-3 rounded-lg bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all" />
            </div>
            
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                {t('emailPlaceholder')}
              </label>
              <input type="email" name="email" id="email" required placeholder={t('emailPlaceholder')} className="px-4 py-3 rounded-lg bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all" />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="message" className="text-sm font-semibold text-gray-700 dark:text-gray-300">
              {t('messagePlaceholder')}
            </label>
            <textarea name="message" id="message" required rows={5} placeholder={t('messagePlaceholder')} className="px-4 py-3 rounded-lg bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none"></textarea>
          </div>

          <button type="submit" disabled={isSubmitting} className="w-full py-4 bg-black dark:bg-white text-white dark:text-black font-bold rounded-lg hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-2">
            {isSubmitting ? t('sending') : t('sendBtn')}
          </button>

          {status === 'success' && <p className="text-green-600 dark:text-green-400 text-center font-medium mt-2">{t('success')}</p>}
          {status === 'error' && <p className="text-red-600 dark:text-red-400 text-center font-medium mt-2">{t('error')}</p>}

        </form>
      </div>
    </section>
  );
}