import type { TFunction } from 'i18next';
import { useNavigate } from 'react-router-dom';
import BarsIcon from '../../assets/icons/bars.svg?react';
import SearchIcon from '../../assets/icons/search.svg?react';

interface NavbarEndProp {
  t: TFunction;
}

export default function NavbarEnd({ t }: NavbarEndProp) {
  const navigate = useNavigate();

  return (
    <div className="navbar-end">
      <label
        htmlFor="navbar-1-toggle"
        className="cursor-pointer p-3 sm:hidden rounded-xl border border-transparent hover:border hover:border-border-primary"
      >
        <BarsIcon className="h-5 w-5" />
      </label>

      <div className="flex items-center sm:gap-1">
        <button className="hidden md:block p-3 rounded-xl border border-transparent hover:border hover:border-border-primary cursor-pointer group">
          <SearchIcon className="h-5 w-5 text-text-muted group-hover:text-brand-secondary" />
        </button>

        <button
          onClick={() => navigate('/')}
          className="hidden sm:flex justify-center items-center btn rounded-full px-8 py-6 bg-brand-accent text-md"
        >
          {t('Start reading')}
        </button>
      </div>
    </div>
  );
}
