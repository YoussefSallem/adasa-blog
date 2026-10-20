import { lazy, useEffect, useState } from 'react';
import VerticalCard from '../../../components/cards/VerticalCard';
import type { Post } from '../../../data';
import BlogPagination from '../BlogPagination';
import PostCounter from './PostCounter';
import ResetHandler from './ResetHandler';
import ViewSwitcher from './ViewSwitcher';

interface BlogFeedProps {
  posts: Post[];
  hasActiveFilters: boolean;
  onReset: () => void;
}

const HorizontalCard = lazy(
  () => import('./../../../components/cards/HorizontalCard'),
);

export default function BlogFeed({
  posts,
  hasActiveFilters,
  onReset,
}: BlogFeedProps) {
  // Handeling View Switching:
  const [viewMode, setViewMode] = useState<'vertical' | 'horizontal'>(
    'vertical',
  );

  // Handeling Pagination:
  const [currentPage, setCurrentPage] = useState<number>(1);

  const posts_Per_Page = 6;
  const totalPages = Math.ceil(posts.length / posts_Per_Page);
  const startIndex = (currentPage - 1) * posts_Per_Page;
  const currentPosts = posts.slice(startIndex, startIndex + posts_Per_Page);

  useEffect(() => {
    setCurrentPage(1);
  }, [posts]);

  

  return (
    <section className="py-5">
      <div className="app-container mt-3 flex flex-col gap-6">
        {/* ToolBar */}
        <div className="flex justify-between items-center">
          <PostCounter count={posts.length} />
          <div className="flex items-center gap-3">
            <ViewSwitcher viewMode={viewMode} onViewChange={setViewMode} />
            <ResetHandler
              hasActiveFilters={hasActiveFilters}
              onReset={onReset}
            />
          </div>
        </div>
        {/* FEED */}
        <div
          className={`${viewMode === 'vertical' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 sm:gap-8 lg:gap-7' : 'flex flex-col gap-6'}`}
        >
          {/* Binding the data with the Card's fields */}
          {currentPosts.map((post) =>
            viewMode === 'vertical' ? (
              <VerticalCard post={post} key={post.id} forHome={false} />
            ) : (
              <HorizontalCard post={post} key={post.id} forHome={false} />
            ),
          )}
        </div>
        <BlogPagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={(page) => setCurrentPage(page)}
        />
      </div>
    </section>
  );
}
