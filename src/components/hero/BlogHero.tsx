import { useTranslation } from 'react-i18next';

export default function BlogHero() {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col gap-5 items-center">
      <div className="badge bg-brand-accent/20 w-25 h-5 py-4 px-5 rounded-2xl felx items-center gap-3 border border-orange-500">
        <span className="text-orange-400">{t('Our Blog')}</span>
      </div>

      <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 capitalize">
        {t('discover our')}{' '}
        <span className="text-orange-400">{t('articles')}</span>
      </h1>

      <p className="text-xl text-neutral-400 max-w-2xl mx-auto">
        {t(
          'Discover lessons, insights and best practices for modern development',
        )}
      </p>
    </div>
  );
}
