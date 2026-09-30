import Logo from '../../assets/adsa-logo.png';
import type { TFunction } from 'i18next';

interface NavbarStartProp {
  t: TFunction;
}

export default function NavbarStart({ t }: NavbarStartProp) {
  return (
    <div className="navbar-start flex items-center gap-2">
      <img src={Logo} alt="adsa-logo" className="w-10" />

      <div className="flex flex-col justify-between">
        <span className="text-xl font-bold">{t('Adasa')}</span>
        <span className="text-xs text-brand-secondary hidden lg:block font-medium">
          {t('The world of photography')}
        </span>
      </div>
    </div>
  );
}
