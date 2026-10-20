import { useTranslation } from 'react-i18next';
import Badge from '../badge/Badge';

export default function BlogHero() {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col gap-5 items-center">
      <Badge text="Our Blog" width="w-25" />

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
