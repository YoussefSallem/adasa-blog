import { useTranslation } from 'react-i18next';
import type { Author } from '../../../data';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCalendar, faClock } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';

type DetailsHeroBodyProps = {
  category: string;
  date: string;
  readTime: string;
  title: string;
  author: Author;
};

export default function DetailsHeroBody({
  category,
  date,
  readTime,
  author,
  title,
}: DetailsHeroBodyProps) {
  const { t } = useTranslation();
  return (
    <div className="hero-content flex flex-col gap-4 items-start z-30">
      <div className="flex items-center gap-3">
        <Link
          to={`/blog?category=${category}`}
          className="px-4 py-2 bg-orange-500 text-white text-sm font-bold rounded-full hover:bg-orange-600 transition-colors cursor-pointer"
        >
          {t(category)}
        </Link>

        <p className="flex items-center gap-1">
          <FontAwesomeIcon icon={faCalendar} aria-hidden="true" />

          <span className="">{date}</span>
        </p>

        <p className="flex items-center gap-1">
          <FontAwesomeIcon icon={faClock} aria-hidden="true" />

          <span className="">{readTime}</span>

          <span className="">{t('minutes to read')}</span>
        </p>
      </div>

      <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight max-w-4xl">
        {t(title)}
      </h1>

      <div className="flex items-center gap-4 p-4 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 w-fit">
        <figure className="">
          <img
            src={author.avatar}
            alt=""
            className="w-14 h-14 rounded-full object-cover ring-2 ring-orange-500/50"
          />
        </figure>

        <div className="flex flex-col gap-2">
          <span className="font-bold text-white">{author.name}</span>

          <span className="text-sm text-white/60">{author.role}</span>
        </div>
      </div>
    </div>
  );
}
