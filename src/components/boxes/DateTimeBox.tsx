import type { IconDefinition } from '@fortawesome/free-brands-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useTranslation } from 'react-i18next';

type DateTimeBoxProps = {
  icon: IconDefinition;
  text: string;
  isTime: boolean;
};
export default function DateTimeBox({ icon, text, isTime }: DateTimeBoxProps) {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col items-center gap-3 bg-background-primary p-4 rounded-xl w-full lg:w-35 h-35">
      <FontAwesomeIcon
        icon={icon}
        className="text-xl text-orange-500"
        aria-hidden="true"
      />

      <div className="font-bold text-lg text-center">
        <span>{text}</span>
        <p className="font-semibold text-md lg:text-sm">{`${isTime ? t('minutes to read') : ''}`}</p>
      </div>

      <span className="text-neutral-500 text-xs">
        {`${isTime ? t('reading time') : t('posting date')}`}
      </span>
    </div>
  );
}
