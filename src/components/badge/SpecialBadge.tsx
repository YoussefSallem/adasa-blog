import { faStar } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useTranslation } from 'react-i18next';

interface SpecialBadgeProps {
  position: string;
}

export default function SpecialBadge({ position }: SpecialBadgeProps) {
  const { t } = useTranslation();

  return (
    <span
      className={`absolute ${position} inline-flex items-center gap-1.5 px-3 py-1.5 bg-linear-to-r from-orange-500 to-yellow-500 text-white text-xs font-semibold rounded-full`}
    >
      <FontAwesomeIcon icon={faStar} />
      {t('special')}
    </span>
  );
}
