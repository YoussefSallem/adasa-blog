import {
  faGear,
  faMountainSun,
  faSliders,
  faSun,
  faUser,
} from '@fortawesome/free-solid-svg-icons';
import { useTranslation } from 'react-i18next';
import Badge from '../../components/badge/Badge';
import { categories } from '../../data';
import CategoryBox from './CategoryBox';

export default function CategoryExplore() {
  const { t } = useTranslation();

  const iconsArr = [faSun, faUser, faMountainSun, faSliders, faGear];

  return (
    <section className="bg-background-secondary py-15 border-y-2 border-border-primary">
      <div className="app-container flex flex-col items-center gap-5">
        <div className="flex flex-col items-center gap-4">
          <Badge text="categories" width="w-25" />
          <h2 className="capitalize text-white text-4xl sm:text-6xl font-bold text-center">
            {t('explore by topic')}
          </h2>
          <p className="text-neutral-400">
            {t('Explore content made for you')}
          </p>
        </div>

        <div className="w-full grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {categories.slice(1).map((category, index) => (
            <CategoryBox
              key={category.value}
              icon={iconsArr[index]}
              category={category}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
