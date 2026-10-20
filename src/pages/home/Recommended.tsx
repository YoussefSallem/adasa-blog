import { faAngleRight } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router-dom';
import Badge from '../../components/badge/Badge';
import HorizontalCard from '../../components/cards/HorizontalCard';
import VerticalCard from '../../components/cards/VerticalCard';
import { posts } from '../../data';

export default function Recommended() {
  const { t, i18n } = useTranslation();

  const isRTL = i18n.dir() === 'rtl';

  return (
    <section className="py-15">
      <div className="app-container flex flex-col gap-10">
        {/* UPPER PART */}
        <div className="flex flex-col gap-8 sm:flex-row sm:justify-between">
          <div className="flex flex-col items-center sm:items-start gap-7">
            <Badge text="special" width="w-25" />

            <h2 className="text-white capitalize text-4xl sm:text-6xl font-bold">
              {t('featured articles')}
            </h2>

            <p className="text-center text-neutral-400 text-md sm:text-lg">
              {t('Handpicked content to launch your learning journey')}
            </p>
          </div>

          {/* BTN */}
          <NavLink
            to="/blog"
            className="self-center sm:self-end group inline-flex items-center gap-2 px-5 py-2.5 bg-linear-to-r from-orange-500 to-orange-600 text-white rounded-xl font-medium transition-all duration-300 hover:-translate-y-0.5"
          >
            {t('View All')}
            <FontAwesomeIcon
              icon={faAngleRight}
              className={`w-4 h-4 transition-transform ${isRTL ? 'group-hover:-translate-x-1  rotate-180' : 'group-hover:translate-x-1'}`}
            />
          </NavLink>
        </div>

        {/* LOWER PART */}
        <div className="flex flex-col gap-5">
          {posts.slice(0, 3).map((post) => (
            <div key={post.id}>
              <div className="hidden sm:block">
                <HorizontalCard post={post} forHome={true} />
              </div>
              <div className="block sm:hidden px-4">
                <VerticalCard post={post} forHome={true} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
