import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { faChevronLeft } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import type { Category } from '../../data';

interface CategoryBoxProps {
  icon: IconDefinition;
  category: Category;
}

export default function CategoryBox({ icon, category }: CategoryBoxProps) {
  const { t, i18n } = useTranslation();

  const isRTL = i18n.dir() === 'rtl';

  return (
    <Link
      to={`/blog?category=${category.name}`}
      className="group block p-6 rounded-2xl bg-background-secondary border border-border-primary transition-all duration-500 hover:border-orange-500/30  hover:-translate-y-1
      hover:bg-linear-to-br from-orange-500 to-yellow-500 relative"
    >
      <div className="absolute top-6 inset-e-6 w-8 h-8 rounded-full bg-border-primary flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:bg-white/20 transition-all duration-300">
        <FontAwesomeIcon
          icon={faChevronLeft}
          className={`w-4 h-4 text-white ${isRTL ? '' : 'rotate-180'}`}
        />
      </div>

      <div className="w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-white/20 transition-colors duration-300 border border-orange-500/20 group-hover:border-transparent">
        <FontAwesomeIcon
          icon={icon}
          className="text-xl text-orange-500 group-hover:text-white transition-colors duration-300"
        />
      </div>

      <h3 className="font-bold text-lg text-white group-hover:text-white transition-colors duration-300 mb-1">
        {t(category.name)}
      </h3>

      <span className="text-sm text-neutral-500 group-hover:text-white/80 transition-colors duration-300">
        {`${category.count} ${t('article')}`}
      </span>
    </Link>
  );
}
