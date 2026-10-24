import { useTranslation } from 'react-i18next';
import HeroBox from '../boxes/HeroBox';
import {
  faBookOpen,
  faNewspaper,
  faPenNib,
  faUsers,
} from '@fortawesome/free-solid-svg-icons';
import Badge from '../badge/Badge';

export default function AboutHero() {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col gap-9 items-center">
      <Badge text="About Us" width="w-25" />

      <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white capitalize">
        {t('our mission is to')}
        {` `}
        <span className="text-orange-400">{t('inspire')}</span>
      </h1>

      <p className="text-xl md:text-2xl text-neutral-400 max-w-2xl mx-autos">
        {t('about hero p')}
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <HeroBox icon={faUsers} firstText="+2m" secondText="monthly reader" />
        <HeroBox
          icon={faNewspaper}
          firstText="+500"
          secondText="published article"
        />
        <HeroBox
          icon={faPenNib}
          firstText="+50"
          secondText="professional blogger"
        />
        <HeroBox icon={faBookOpen} firstText="+15" secondText="rate" />
      </div>
    </div>
  );
}
