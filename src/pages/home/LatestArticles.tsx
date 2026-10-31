import { faArrowRightLong } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router-dom';
import Badge from '../../components/badge/Badge';
import { posts } from '../../data';
import VerticalCard from '../../components/cards/VerticalCard';

export default function LatestArticles() {
  const { t, i18n } = useTranslation();

  const isRTL = i18n.dir() === 'rtl';

  return (
    <section className="py-15">
      <div className="app-container flex flex-col items-center gap-6 sm:gap-10">
        {/* UPPER PART */}
        <div className="w-full flex flex-col gap-8 sm:flex-row sm:justify-between">
          {/* RIGHT SIDE */}
          <div className="flex flex-col items-center sm:items-start gap-7">
            <Badge text="the latest" width="w-30" />

            <h2 className="text-white capitalize text-4xl sm:text-6xl font-bold">
              {t('latest articles')}
            </h2>

            <p className="text-neutral-400 text-md sm:text-lg">
              {t('Fresh content, hot off the press!')}
            </p>
          </div>

          {/* LEFT SIDE */}
          <NavLink
            to="/blog"
            className="self-center sm:self-end group inline-flex items-center gap-2 px-5 py-2.5 text-orange-500 font-semibold hover:text-orange-400"
          >
            {t('View all articles')}
            <FontAwesomeIcon
              icon={faArrowRightLong}
              className={`w-4 h-4 transition-transform ${isRTL ? 'group-hover:-translate-x-1  rotate-180' : 'group-hover:translate-x-1'}`}
            />
          </NavLink>
        </div>

        {/* LOWER PART */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-7 lg:gap-15">
          {posts.slice(3, 6).map((post) => (
            <VerticalCard post={post} forHome={false} />
          ))}
        </div>
      </div>
    </section>
  );
}
