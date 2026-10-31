import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Outlet } from 'react-router-dom';
import Footer from '../footer/Footer';
import LanguageSwitcher from '../lang-switcher/LanguageSwitcher';
import Navbar from '../navbar/Navbar';
import ScrollToTop from '../scroll/ScrollToTop';

export default function Layout() {
  const { i18n } = useTranslation();

  useEffect(() => {
    const savedLang = localStorage.getItem('lang') || 'en';

    i18n.changeLanguage(savedLang);

    document.documentElement.dir = savedLang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = savedLang;
  }, []);

  return (
    <div className="relative min-h-screen w-full bg-background-primary">
      <ScrollToTop />

      <Navbar />

      <LanguageSwitcher />

      <main className="">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
