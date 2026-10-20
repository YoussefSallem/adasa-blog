import { useTranslation } from 'react-i18next';
import { categories } from '../../../data';

interface CategoryFilterProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

export default function CategoryFilter({
  selectedCategory,
  onSelectCategory,
}: CategoryFilterProps) {
  const { t } = useTranslation();

  return (
    <ul className="grid grid-cols-3 lg:grid-cols-6 gap-x-2.5 gap-y-4 sm:gap-2.5">
      {categories.map((el) => (
        <li key={el.value}>
          <input
            type="radio"
            name="cat-filter"
            className="peer hidden"
            id={el.value}
            value={el.value}
            checked={selectedCategory === el.name}
            onChange={() => onSelectCategory(el.name)}
          />

          <label
            htmlFor={el.value}
            className="block text-center cursor-pointer px-1 sm:px-2.5 py-2 rounded-xl text-sm font-medium transition-all duration-300 bg-background-secondary text-neutral-400 border border-border-primary hover:border-orange-500/30 peer-checked:text-white peer-checked:bg-linear-to-r from-orange-500 to-orange-600 capitalize"
          >
            {t(el.value)}
          </label>
        </li>
      ))}
    </ul>
  );
}
