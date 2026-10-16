import { useTranslation } from 'react-i18next';

interface CategoryFilterProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

export default function CategoryFilter({
  selectedCategory,
  onSelectCategory,
}: CategoryFilterProps) {
  const { t } = useTranslation();

  // const categoriesArr = [
  //   { value: 'all', label: t('All') },
  //   { value: 'lighting', label: t('Lighting') },
  //   { value: 'portrait', label: t('Portrait') },
  //   { value: 'landscape', label: t('Landscape') },
  //   { value: 'techniques', label: t('Techniques') },
  //   { value: 'equipment', label: t('Equipment') },
  // ];

  const categoriesArr = [
    { value: 'all', label: t('All') },
    { value: 'إضاءة', label: t('Lighting') },
    { value: 'بورتريه', label: t('Portrait') },
    { value: 'مناظر طبيعية', label: t('Landscape') },
    { value: 'تقنيات', label: t('Techniques') },
    { value: 'معدات', label: t('Equipment') },
  ];

  return (
    <ul className="grid grid-cols-3 lg:grid-cols-6 gap-x-2.5 gap-y-4 sm:gap-2.5">
      {categoriesArr.map((el) => (
        <li key={el.value}>
          <input
            type="radio"
            name="cat-filter"
            className="peer hidden"
            id={t(el.value)}
            value={el.value}
            checked={selectedCategory === el.value}
            onChange={() => onSelectCategory(el.value)}
          />

          <label  
            htmlFor={t(el.value)}
            className="block text-center cursor-pointer px-1 sm:px-2.5 py-2 rounded-xl text-sm font-medium transition-all duration-300 bg-background-secondary text-neutral-400 border border-border-primary hover:border-orange-500/30 peer-checked:text-white peer-checked:bg-linear-to-r from-orange-500 to-orange-600"
          >
            {el.label}
          </label>
        </li>
      ))}
    </ul>
  );
}
