import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';
import { siteInfo } from '../../data/siteInfo';
import LeftArrow from '../../assets/icons/left-arrow.svg?react';
import Love from '../../assets/icons/heart.svg?react';
import Logo from '../../assets/adsa-logo.png';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faGithub,
  faLinkedin,
  faXTwitter,
  faYoutube,
} from '@fortawesome/free-brands-svg-icons';

export default function Footer() {
  const { t, i18n } = useTranslation();

  const isRTL = i18n.dir() === 'rtl';

  const navigate = useNavigate();

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background-primary">
      <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-8 px-4 pt-10 pb-5">
        {/*---------- COL 1 ----------*/}
        <div className="flex flex-col gap-3">
          <button
            onClick={() => navigate('/')}
            className="flex justify-normal items-start gap-2 cursor-pointer"
          >
            <span className="btn btn-square bg-brand-accent rounded-xl font-amiri felx justify-center items-center">
              <img src={Logo} alt="" className="w-6 brightness-0 invert" />
            </span>

            <h3 className="font-semibold">{t('Adasa')}</h3>
          </button>

          <p className="text-md lg:text-sm text-neutral-500">
            {t(`${siteInfo.description}`)}
          </p>

          {/* SOCIAL BTN BOX */}
          <div className="flex justify-start items-center gap-5">
            <button className="bg-background-secondary w-10 h-10 rounded-lg border border-neutral-800 flex justify-center items-center btn hover:bg-orange-500 transition-transform duration-300 hover:scale-115 group">
              <FontAwesomeIcon
                icon={faYoutube}
                className="text-neutral-200 group-hover:text-white text-lg transition-transform duration-400 group-hover:scale-115"
              />
            </button>

            <button className="bg-background-secondary w-10 h-10 rounded-lg border border-neutral-800 flex justify-center items-center btn hover:bg-orange-500 transition-transform duration-300 hover:scale-115 group">
              <FontAwesomeIcon
                icon={faLinkedin}
                className="text-neutral-200 group-hover:text-white text-lg transition-transform duration-400 group-hover:scale-115"
              />
            </button>

            <button className="bg-background-secondary w-10 h-10 rounded-lg border border-neutral-800 flex justify-center items-center btn hover:bg-orange-500 transition-transform duration-300 hover:scale-115 group">
              <FontAwesomeIcon
                icon={faGithub}
                className="text-neutral-200 group-hover:text-white text-lg transition-transform duration-400 group-hover:scale-115"
              />
            </button>

            <button className="bg-background-secondary w-10 h-10 rounded-lg border border-neutral-800 flex justify-center items-center btn hover:bg-orange-500 transition-transform duration-300 hover:scale-115 group">
              <FontAwesomeIcon
                icon={faXTwitter}
                className="text-neutral-200 group-hover:text-white text-lg transition-transform duration-400 group-hover:scale-115"
              />
            </button>
          </div>
        </div>

        {/*---------- COL 2 ----------*/}
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <div className="hidden lg:block w-8 h-0.5 rounded-2xl bg-linear-to-r from-orange-500 to-yellow-500"></div>
            <h3 className="font-semibold">{t('explore')}</h3>
          </div>

          <ul className="flex flex-col gap-5">
            <Link to="/" className="footer-btn group">
              <LeftArrow
                className={`footer-btn-icon transform ${isRTL ? '' : 'rotate-180'}`}
              />
              {t('Home')}
            </Link>

            <Link to="/blog" className="footer-btn group">
              <LeftArrow
                className={`footer-btn-icon transform ${isRTL ? '' : 'rotate-180'}`}
              />

              {t('Blog')}
            </Link>

            <Link to="/about" className="footer-btn group">
              <LeftArrow
                className={`footer-btn-icon transform ${isRTL ? '' : 'rotate-180'}`}
              />

              {t('About')}
            </Link>
          </ul>
        </div>

        {/*---------- COL 3 ----------*/}
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <div className="hidden lg:block w-8 h-0.5 rounded-2xl bg-linear-to-r from-orange-500 to-yellow-500"></div>

            <h3 className="font-semibold">{t('categories')}</h3>
          </div>

          <ul className="flex flex-col gap-5">
            <Link to="/" className="footer-btn group">
              <LeftArrow
                className={`footer-btn-icon transform ${isRTL ? '' : 'rotate-180'}`}
              />

              {t('Lighting')}
            </Link>

            <Link to="/" className="footer-btn group">
              <LeftArrow
                className={`footer-btn-icon transform ${isRTL ? '' : 'rotate-180'}`}
              />

              {t('Portrait')}
            </Link>

            <Link to="/" className="footer-btn group">
              <LeftArrow
                className={`footer-btn-icon transform ${isRTL ? '' : 'rotate-180'}`}
              />

              {t('Landscape')}
            </Link>

            <Link to="/" className="footer-btn group">
              <LeftArrow
                className={`footer-btn-icon transform ${isRTL ? '' : 'rotate-180'}`}
              />

              {t('foo')}
            </Link>
          </ul>
        </div>

        {/*---------- COL 4 ----------*/}
        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-3">
            <div className="hidden lg:block w-8 h-0.5 rounded-2xl bg-linear-to-r from-orange-500 to-yellow-500"></div>

            <h3 className="font-semibold">{t('Keep in touch')}</h3>
          </div>

          <p className="text-sm text-neutral-500 ">
            {t('Subscribe to our Newsletter')}
          </p>

          <input
            type="email"
            name="email"
            id="email"
            placeholder={t('please enter your email')}
            className="bg-background-secondary p-3 rounded-xl border-2 border-border-primary focus:outline-brand-accent "
          />

          <Link to="/" className="btn bg-brand-accent rounded-2xl uppercase ">
            {t('Subscribe')}
          </Link>
        </div>
      </div>

      {/* Separating Line */}
      <div className="w-full border-b border-neutral-800"></div>

      {/*---------- FOOTER BOTTOM ----------*/}
      <div className="container mx-auto flex flex-col gap-5 md:flex-row justify-between items-center py-4 px-4">
        <div className="text-xs text-neutral-500">
          &copy; {currentYear} {t('Adasa')}. {t('made with')}{' '}
          <Love className="text-orange-500 w-3 h-3 inline" />{' '}
          {t('all rights reserved')}.
        </div>

        <div className="flex items-center gap-8 underline underline-offset-3">
          <Link
            className="text-xs text-neutral-500 hover:text-orange-500"
            to="/"
          >
            {t('Terms and Conditions')}
          </Link>

          <Link
            className="text-xs text-neutral-500 hover:text-orange-500"
            to="/"
          >
            {t('privacy policy')}
          </Link>
        </div>
      </div>
    </footer>
  );
}
