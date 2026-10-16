import { Outlet } from 'react-router-dom';
import Hero from '../hero/Hero';
import Navbar from '../navbar/Navbar';
import LanguageSwitcher from '../lang-switcher/LanguageSwitcher';
import { useTranslation } from 'react-i18next';
import { useEffect } from 'react';
import Footer from '../footer/Footer';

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
      <Navbar />

      <Hero />

      <LanguageSwitcher />

      <main className="container mx-auto">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
