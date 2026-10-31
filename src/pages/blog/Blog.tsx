import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { posts as allPosts } from '../../data';
import BlogControls from './blog-controls/BlogControls';
import BlogFeed from './blog-feed/BlogFeed';
import Hero from '../../components/hero/Hero';

export default function Blog() {
  // Catching Parms:
  const [searchParams] = useSearchParams();

  const category = searchParams.get('category');

  const [selectedCategory, setSelectedCategory] = useState<string>(
    category ?? 'all',
  );

  useEffect(() => {
    if (category) {
      setSelectedCategory(category);
    }
  }, [category]);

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
    <>
      <Hero />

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
    </>
  );
}
