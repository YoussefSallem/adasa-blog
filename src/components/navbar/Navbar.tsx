import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate } from 'react-router-dom';
import NavbarCenter from './NavbarCenter';
import NavbarCollapse from './NavbarCollapse';
import NavbarEnd from './NavbarEnd';
import NavbarStart from './NavbarStart';

export interface NavOption {
  value: string;
  path: string;
}

export default function Navbar() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();

  const navOpts: NavOption[] = [
    {
      value: 'Home',
      path: '/',
    },
    {
      value: 'Blog',
      path: '/blog',
    },
    {
      value: 'About',
      path: '/about',
    },
  ];

  const handleNavChange = (_: string, index: number) => {
    navigate(navOpts[index].path);
  };

  const activeIndex = navOpts.findIndex(
    (obj) => obj.path === location.pathname,
  );

  return (
    <div className="max-lg:collapse bg-bg-primary  shadow-sm w-full py-1">
      {/***************  TRIGGER COLLAPSE MENU ***************/}
      <input id="navbar-1-toggle" className="peer hidden" type="checkbox" />
      <div className="container sm:mx-auto">
        <div className="collapse-title navbar">
          {/***************  START ***************/}
          <NavbarStart t={t} />

          {/***************  MIDDLE ***************/}
          <NavbarCenter
            items={navOpts.map((e) => t(`${e.value}`))}
            onNavChange={handleNavChange}
            activeIndex={activeIndex !== -1 ? activeIndex : 0}
          />

          {/***************  END ***************/}
          <NavbarEnd t={t} />
        </div>
      </div>

      {/***************  COLLAPSE MENU ***************/}
      <NavbarCollapse t={t} navOpts={navOpts} />
    </div>
  );
}
