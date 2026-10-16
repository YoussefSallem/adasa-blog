import { useMemo, useState } from 'react';
import { posts as allPosts } from '../../data';
import BlogControls from './blog-controls/BlogControls';
import BlogFeed from './blog-feed/BlogFeed';

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>(''); // Stores What user types into the search input.

  const filteredPosts = useMemo(
    () => {
      return allPosts.filter((post) => {
        const matchesCategory =
          selectedCategory === 'all' || post.category === selectedCategory;

        const matchesSearch =
          post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());

        return matchesCategory && matchesSearch;
      });
    },
    // If any of the below values has changed, run the logic inside useMemo again:
    [selectedCategory, searchQuery, allPosts],
  );

  const handleResetFilter = () => {
    setSelectedCategory('all');
    setSearchQuery('');
  };

  const hasActiveFilters =
    selectedCategory !== 'all' || searchQuery.trim() !== '';

  return (
    <section className="py-3 my-5 relative pb-4 after:content-[''] after:absolute after:bottom-0 after:left-0 after:right-0 after:w-full after:border-b after:border-neutral-700">
      <BlogControls
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <BlogFeed
        posts={filteredPosts}
        hasActiveFilters={hasActiveFilters}
        onReset={handleResetFilter}
      />
    </section>
  );
}
