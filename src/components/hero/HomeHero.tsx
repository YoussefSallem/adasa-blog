import {
  faArrowRightLong,
  faFolderOpen,
  faNewspaper,
  faPenNib,
  faUsers,
} from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router-dom';
import HeroBox from './HeroBox';

export default function HomeHero() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.dir() === 'rtl';

  return (
    <div className="flex flex-col gap-9 items-center">
      <div className="badge bg-brand-accent/20 w-40 h-5 py-4 px-4 rounded-2xl felx items-center gap-3 border border-orange-500">
        <span className="text-orange-400">{t('Welcome to Adasa')}</span>
      </div>

      <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white capitalize">
        {t('explore the')}
        {` `}
        <span className="text-orange-400">{t('art')}</span> <br />
        {t('of photography')}
      </h1>

      <p className="text-xl md:text-2xl text-neutral-400 max-w-2xl mx-autos">
        {t(
          'Immerse yourself in the secrets and practical tips of the pros to develop your photography skills.',
        )}
      </p>

      {/* BTNS */}
      <div className="flex flex-col items-center sm:flex-row sm:justify-center gap-5 w-full">
        <NavLink
          to="/blog"
          className="btn w-full sm:w-3/9 rounded-3xl bg-brand-accent text-white group py-6 hover:translate-y-[-0.8px] active:translate-y-[0.8px]"
        >
          {t('Browse Blogs')}

          <FontAwesomeIcon
            icon={faArrowRightLong}
            className={`text-white group-hover:translate-x-1.25 transition-transform duration-300 ${isRTL ? 'rotate-180 group-hover:translate-x-[-0.3125rem]' : ''}`}
          />
        </NavLink>

        <NavLink
          to="/about"
          className="btn w-full sm:w-2/9 py-6 rounded-3xl bg-white/5 hover:bg-orange-500/15 hover:border-orange-500"
        >
          {t('Learn More')}
        </NavLink>
      </div>

      {/* BOTTOM ICONS */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <HeroBox icon={faNewspaper} firstText="+50" secondText="article" />
        <HeroBox icon={faUsers} firstText="+10k" secondText="reader" />
        <HeroBox icon={faFolderOpen} firstText="4" secondText="categories" />
        <HeroBox icon={faPenNib} firstText="6" secondText="author" />
      </div>
    </div>
  );
}
