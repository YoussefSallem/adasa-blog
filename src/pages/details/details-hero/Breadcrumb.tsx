import { faAngleRight, faHouse } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import AutoFlippedIcon from '../../../components/icon/AutoFlippedIcon';

type BreadCrumbProps = {
  category: string;
};

export default function Breadcrumb({ category }: BreadCrumbProps) {
  const { t } = useTranslation();

  return (
    <div className="absolute inset-s-10 top-10 flex items-center gap-2 text-white/70 px-4 py-2 bg-black/30 backdrop-blur-md rounded-full text-sm border border-white/10 z-30">
      <Link to="/" className="hover:text-white">
        <FontAwesomeIcon icon={faHouse} aria-hidden="true" />
      </Link>

      <AutoFlippedIcon icon={faAngleRight} />

      <Link to="/blog" className="hover:text-white">
        {t('Blog')}
      </Link>

      <AutoFlippedIcon icon={faAngleRight} />

      <span className="text-orange-400 font-medium">{t(category)}</span>
    </div>
  );
}
