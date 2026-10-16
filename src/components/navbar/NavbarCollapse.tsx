import type { TFunction } from 'i18next';
import { NavLink, useNavigate } from 'react-router-dom';
import type { NavOption } from './Navbar';

interface NavbarCollapseProp {
  t: TFunction;
  navOpts: NavOption[];
}

export default function NavbarCollapse({ t, navOpts }: NavbarCollapseProp) {
  const navigate = useNavigate();

  return (
    <div className="collapse-content lg:hidden z-1 flex flex-col">
      <ul className="menu w-full">
        {navOpts.map((obj) => (
          <li key={obj.value}>
            <NavLink to={`${obj.path}`}>{t(`${obj.value}`)}</NavLink>
          </li>
        ))}
      </ul>

      <button
        onClick={() => navigate('/')}
        className="flex justify-center items-center sm:hidden btn rounded-full px-8 py-6 bg-brand-accent text-md"
      >
        {t('Start reading')}
      </button>
    </div>
  );
}
