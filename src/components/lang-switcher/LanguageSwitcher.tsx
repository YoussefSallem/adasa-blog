import { useTranslation } from 'react-i18next';

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();

  const changeLang = () => {
    const lang = i18n.language === 'en' ? 'ar' : 'en';

    i18n.changeLanguage(lang);

    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;

    localStorage.setItem('lang', lang);
  };

  return (
    <button
      onClick={changeLang}
      className="btn btn-circle btn-soft bg-brand-accent/30 hover:bg-brand-accent btn-lg sm:btn-xl flex justify-center items-center font-amiri fixed bottom-5 inset-e-5 z-50"
    >
      {i18n.language === 'en' ? 'ع' : 'EN'}
    </button>
  );
}
