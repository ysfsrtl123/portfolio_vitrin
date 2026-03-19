import { getRequestConfig } from 'next-intl/server';

const locales = ['en', 'de', 'tr'];

export default getRequestConfig(async ({ requestLocale }) => {
  // Yeni nesil next-intl sürümlerinde locale değeri requestLocale üzerinden asenkron alınır
  let locale = await requestLocale;

  // Eğer gelen dil tanımsızsa veya bizim desteklediğimiz dillerden biri değilse, 
  // notFound() fırlatıp 404'e düşürmek yerine varsayılan olarak 'en' (İngilizce) yapıyoruz.
  if (!locale || !locales.includes(locale as any)) {
    locale = 'en';
  }

  return {
    locale, // Yapılandırmaya locale'i de dahil etmemiz gerekiyor
    messages: (await import(`../messages/${locale}.json`)).default
  };
});