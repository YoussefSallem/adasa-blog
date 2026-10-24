import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

type ValueBoxProps = {
  icon: IconDefinition;
  firstText: string;
  secondText: string;
};

export default function ValueBox({
  icon,
  firstText,
  secondText,
}: ValueBoxProps) {
  const { t } = useTranslation();

  return (
    <div className="min-h-40 py-6 px-10 rounded-2xl flex flex-col justify-around items-center text-center gap-2 bg-background-secondary/70 border border-border-primary hover:bg-linear-to-br from-orange-500/10 to-yellow-500/10 hover:border-orange-500/30 transition-colors duration-300 group">
      <FontAwesomeIcon
        className="text-2xl text-orange-500 group-hover:text-white transition-colors duration-300"
        icon={icon}
      />

      <h3 className="text-lg font-bold text-white group-hover:text-orange-500 transition-colors duration-300 capitalize">
        {t(`${firstText}`)}
      </h3>

      <span className="text-neutral-500 text-sm">{t(`${secondText}`)}</span>
    </div>
  );
}
