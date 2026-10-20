import { faChevronLeft } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import type { Category } from '../../data';

interface CatNavBtnProps {
  category: Category;
}

export default function CatNavBtn({ category }: CatNavBtnProps) {
  const { t, i18n } = useTranslation();

  const isRTL = i18n.dir() === 'rtl';

  return (
    <Link
      to={`/blog?category=${category.name}`}
      className="footer-btn group capitalize"
    >
      <FontAwesomeIcon
        icon={faChevronLeft}
        className={`footer-btn-icon transform ${isRTL ? '' : 'rotate-180'}`}
      />
      {t(category.value)}
    </Link>
  );
}
