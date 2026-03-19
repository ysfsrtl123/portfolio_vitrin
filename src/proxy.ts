import createMiddleware from 'next-intl/middleware';

export default createMiddleware({
  locales: ['en', 'de', 'tr'],
  defaultLocale: 'en' // Varsayılan dili İngilizce yapıyoruz
});

export const config = {
  // Statik dosyaları ve API rotalarını dil yönlendirmesinden hariç tut
  matcher: ['/((?!api|_next|.*\\..*).*)']
};