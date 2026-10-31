import { Link } from 'react-router-dom';
import type { Author } from '../../data';
import { useTranslation } from 'react-i18next';

type RecommendedCardProps = {
  slug: string;
  category: string;
  img: string;
  title: string;
  author: Author;
  readTime: string;
};

export default function RecommendedCard({
  slug,
  category,
  img,
  title,
  author,
  readTime,
}: RecommendedCardProps) {
  const { t } = useTranslation();

  return (
    <Link
      to={`/blog/${slug}`}
      className="group relative bg-[#111111] rounded-2xl overflow-hidden border border-border-primary hover:border-orange-500/30 transition-all duration-500 flex flex-col gap-10"
    >
      <figure className="relative">
        <img src={img} alt="" className="" />

        <span className="absolute inset-s-4 top-4 px-3 py-1 bg-orange-500 text-white text-xs font-bold rounded-full">
          {t(category)}
        </span>

        <div className="absolute inset-0 bg-linear-to-t from-[#111111] to-transparent"></div>
      </figure>

      <div className="p-6">
        <h3 className="font-bold text-white group-hover:text-orange-500 transition-colors line-clamp-2 mb-3 text-center">
          {title}
        </h3>

        <div className="flex justify-between items-center text-sm text-neutral-500">
          <figure className="flex items-center gap-2">
            <img src={author.avatar} alt="" className="w-6 h-6 rounded-full" />

            <span>{author.name}</span>
          </figure>

          <p className="flex items-center gap-1">
            <span>{readTime}</span>
            <span>{t('minutes to read')}</span>
          </p>
        </div>
      </div>
    </Link>
  );
}
