import { useTranslation } from 'react-i18next';
import Badge from '../../components/badge/Badge';
import WriterBox from '../../components/boxes/WriterBox';
import { posts } from '../../data';
import { useEffect, useState } from 'react';

export default function MeetOurTeam() {
  const { t } = useTranslation();

  const [postsCount, setPostsCount] = useState<number>(posts.length);

  useEffect(() => {
    setPostsCount(posts.length);
  }, [posts.length]);

  return (
    <section className="py-15">
      <div className="app-container flex flex-col items-center gap-10 text-center">
        <div className="flex flex-col items-center gap-6">
          <Badge text="our team" width="" />

          <h2 className="text-3xl md:text-4xl font-bold text-white capitalize">
            {t('meet our writers')}
          </h2>

          <p className="text-lg text-neutral-400 max-w-2xl">
            {t(`Our team of`)}
            <span className="text-orange-500">{` ${postsCount} `}</span>
            {t(
              `experienced photographers and writers are passionate about sharing their knowledge with the community.`,
            )}
          </p>
        </div>

        <div className="w-full grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <WriterBox author={post.author} />
          ))}
        </div>
      </div>
    </section>
  );
}
