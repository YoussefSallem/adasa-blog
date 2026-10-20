import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useTranslation } from 'react-i18next';

type HeroBoxProps = {
  icon: IconDefinition;
  firstText: string;
  secondText: string;
};

export default function HeroBox({ icon, firstText, secondText }: HeroBoxProps) {
  const { t } = useTranslation();

  return (
    <div className="py-3 px-12 rounded-3xl flex flex-col items-center gap-2 bg-background-secondary/70 border border-border-primary hover:scale-105 transition-transform duration-300">
      <FontAwesomeIcon className="text-2xl text-orange-500" icon={icon} />

      <span className="text-2xl md:text-3xl font-bold">
        {t(`${firstText}`)}
      </span>

      <span className="text-neutral-500 text-sm">{t(`${secondText}`)}</span>
    </div>
  );
}
