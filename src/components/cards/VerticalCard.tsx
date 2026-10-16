import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAngleLeft, faClock } from '@fortawesome/free-solid-svg-icons';
import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router-dom';
import type { Post } from '../../data';

interface VerticalCardProps {
  post: Post;
}

export default function VerticalCard({ post }: VerticalCardProps) {
  const { title, excerpt, category, image, date, readTime, author } = post;

  const { t, i18n } = useTranslation();

  const isRTL = i18n.dir() === 'rtl';

  return (
    <NavLink
      to={'/'}
      className="w-full h-full card bg-background-secondary rounded-3xl group"
    >
      <figure className="relative">
        <img
          src={image}
          alt="Shoes"
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
        />

        <span className="px-3 py-1 bg-background-primary/80 backdrop-blur-sm text-white text-xs font-semibold rounded-full border border-[#333333] absolute top-4 inset-e-4">
          {t(`${category}`)}
        </span>
      </figure>

      <div className="card-body">
        <p className="flex items-center gap-1 text-sm text-neutral-500">
          <FontAwesomeIcon icon={faClock} className="" />
          {`${t(readTime)} ${t('minutes to read')} `}
          <span className="w-1 h-1 bg-neutral-600 rounded-full"></span>
          {t(`${date}`)}
        </p>

        <h2 className="text-xl font-bold text-white mb-3 group-hover:text-orange-500 transition-colors duration-300 line-clamp-2 leading-tight">
          {t(`${title}`)}
        </h2>

        <p className="text-neutral-400 mb-5 line-clamp-2 text-sm leading-relaxed">
          {t(`${excerpt}`)}
        </p>
      </div>

      <div className="card-footer flex justify-between items-center p-4 border-t border-border-primary">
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

        <div className="w-8 h-8 rounded-full bg-orange-500/10 flex items-center justify-center group-hover:bg-orange-500 transition-colors duration-300 border border-orange-500/20 group-hover:border-transparent">
          <FontAwesomeIcon
            icon={faAngleLeft}
            className={`w-4 h-4 text-orange-500 group-hover:text-white transition-colors duration-300 ${isRTL ? '' : 'rotate-180'}`}
          />
        </div>
      </div>
    </NavLink>
  );
}
