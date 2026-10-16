import { faArrowLeftLong, faClock } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useTranslation } from 'react-i18next';
import type { Post } from '../../data';

interface HorizontalCardProps {
  post: Post;
}

export default function HorizontalCard({ post }: HorizontalCardProps) {
  const { title, excerpt, category, image, date, readTime, author } = post;

  const { t, i18n } = useTranslation();

  const isRTL = i18n.dir() === 'rtl';

  return (
    <article className="h-60 grid grid-cols-6 group cursor-pointer bg-background-secondary rounded-2xl border border-border-primary hover:border-orange-500/30 transition-all duration-500 overflow-hidden">
      <figure className="col-span-2">
        <img
          src={image}
          alt="Album"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </figure>

      <div className="col-span-4 p-6 flex flex-col">
        {/* CARD BODY */}
        <div className="flex flex-col items-start gap-3">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 bg-orange-500/10 text-orange-500 text-xs font-semibold rounded-full border border-orange-500/20">
              {t(`${category}`)}
            </span>
            <p className="flex items-center gap-1 text-sm text-neutral-500">
              <FontAwesomeIcon icon={faClock} className="" />
              {`${t(readTime)} ${t('minutes to read')} `}
              <span className="w-1 h-1 bg-neutral-600 rounded-full"></span>
              {t(`${date}`)}
            </p>
          </div>

          <h2 className="text-xl lg:text-2xl font-bold text-white mb-3 group-hover:text-orange-500 transition-colors duration-300 line-clamp-2">
            {t(`${title}`)}
          </h2>

          <p className="text-neutral-400 mb-4 line-clamp-2 leading-relaxed">
            {t(`${excerpt}`)}
          </p>
        </div>

        {/* CARD FOOTER */}
        <div className="flex justify-between items-center p-4">
          <div className="flex items-center gap-2">
            <figure>
              <img
                src={author.avatar}
                alt="Shoes"
                className="w-9 h-9 rounded-full object-cover"
              />
            </figure>

            <div className="flex flex-col gap-1">
              <p className="text-sm font-medium text-white">
                {t(`${author.name}`)}
              </p>
              <p className="text-xs text-neutral-500">{t(`${author.role}`)}</p>
            </div>
          </div>

          <span className="hidden sm:inline-flex items-center gap-2 text-orange-500 font-semibold text-sm group-hover:gap-3 transition-all duration-300">
            {t(`Read the Article`)}
            <FontAwesomeIcon
              icon={faArrowLeftLong}
              className={`${isRTL ? '' : 'rotate-180'}`}
            />
          </span>
        </div>
      </div>
    </article>
  );
}
