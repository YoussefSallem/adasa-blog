import { faArrowRightLong, faImages } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import RecommendedCard from '../../../components/cards/RecommendedCard';
import AutoFlippedIcon from '../../../components/icon/AutoFlippedIcon';
import { posts, type Post } from '../../../data';

type DetailsFooterProps = {
  currentId: number;
};

export default function DetailsFooter({ currentId }: DetailsFooterProps) {
  const [randomThreePosts, setRandomThreePosts] = useState<Post[]>(
    posts.slice(0, 2),
  );

  useEffect(() => {
    const newArr = posts.filter((p) => p.id !== currentId);

    const maxStartIndex = newArr.length - 3;

    const startIndex = Math.floor(Math.random() * (maxStartIndex + 1));

    const nextThreePosts = newArr.slice(startIndex, startIndex + 3);

    setRandomThreePosts(nextThreePosts);
  }, [currentId]);

  const { t } = useTranslation();

  return (
    <section className="">
      <div className="app-container flex flex-col gap-5">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2.5">
            <span className="flex justify-center items-center w-12 h-12 bg-orange-500/10 rounded-2xl border border-orange-500/30">
              <FontAwesomeIcon
                icon={faImages}
                className="text-orange-500 text-xl"
              />
            </span>
            <p className="flex flex-col items-start gap-1.5">
              <span className="text-2xl font-bold text-white capitalize">
                {t('recommended articles')}
              </span>
              <span className="text-neutral-500 text-sm">
                {t('Explore more featured content')}
              </span>
            </p>
          </div>
          <Link
            to="/blog"
            className="hidden sm:flex items-center gap-2 text-orange-500 hover:text-orange-400 transition-colors group"
          >
            <span className="">{t('View All')}</span>
            <AutoFlippedIcon icon={faArrowRightLong} move={true} />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {randomThreePosts.map((p) => (
            <RecommendedCard
              key={p.id}
              slug={p.slug}
              category={p.category}
              img={p.image}
              title={p.title}
              author={p.author}
              readTime={p.readTime}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
