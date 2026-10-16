import BlogSearch from './BlogSearch';
import CategoryFilter from './CategoryFilter';

interface BlogControlsProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export default function BlogControls({
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
}: BlogControlsProps) {
  return (
    <div className="flex flex-col gap-5 sm:flex-row justify-between items-center py-5 px-7 rounded-xl sticky top-20 z-30 bg-background-primary/90 backdrop-blur-xl">
      <BlogSearch searchQuery={searchQuery} onSearchChange={onSearchChange} />

      <CategoryFilter
        selectedCategory={selectedCategory}
        onSelectCategory={onSelectCategory}
      />
    </div>
  );
}
