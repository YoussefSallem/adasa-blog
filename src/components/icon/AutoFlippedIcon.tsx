import type { IconDefinition } from '@fortawesome/free-brands-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useTranslation } from 'react-i18next';

type ResponsiveIconProp = {
  icon: IconDefinition;
  style?: string;
  move?: boolean;
};

export default function AutoFlippedIcon({
  icon,
  style = '',
  move = false,
}: ResponsiveIconProp) {
  const { i18n } = useTranslation();

  const isRTL = i18n.dir() === 'rtl';

  return (
    <FontAwesomeIcon
      icon={icon}
      className={`${isRTL ? 'rotate-180' : ''} ${move && isRTL ? 'group-hover:-translate-x-1 transition-transform' : 'group-hover:translate-x-1 transition-transform'} ${style}`}
      aria-hidden="true"
    />
  );
}
