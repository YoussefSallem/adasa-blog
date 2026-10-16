import { faBars, faTableCellsLarge } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useTranslation } from 'react-i18next';

interface ViewSwitcherProps {
  viewMode: 'vertical' | 'horizontal';
  onViewChange: (mode: 'vertical' | 'horizontal') => void;
}

export default function ViewSwitcher({
  viewMode,
  onViewChange,
}: ViewSwitcherProps) {
  const { t } = useTranslation();

  return (
    <ul className="hidden sm:flex items-center gap-0.5 bg-background-secondary border border-border-primary p-1.5 rounded-lg">
      <li>
        <input
          type="radio"
          id="portrait-view"
          name="toggle-view"
          className="peer hidden"
          onClick={() => onViewChange('vertical')}
          checked={viewMode === 'vertical'}
        />

        <label
          htmlFor="portrait-view"
          className="cursor-pointer py-1 px-2 rounded-lg transition-all duration-300 text-neutral-400 peer-checked:bg-linear-to-r from-orange-500 to-orange-600 peer-checked:text-white tooltip tooltip-bottom"
          data-tip={t('Grid View')}
        >
          <FontAwesomeIcon icon={faTableCellsLarge} className="w-3" />
        </label>
      </li>

      <li>
        <input
          type="radio"
          id="landscape-view"
          name="toggle-view"
          className="peer hidden"
          onClick={() => onViewChange('horizontal')}
          checked={viewMode === 'horizontal'}
        />

        <label
          htmlFor="landscape-view"
          className="cursor-pointer py-1 px-2 rounded-lg transition-all duration-300 text-neutral-400 peer-checked:bg-linear-to-r from-orange-500 to-orange-600 peer-checked:text-white tooltip tooltip-bottom"
          data-tip={t('List View')}
        >
          <FontAwesomeIcon icon={faBars} className="w-3" />
        </label>
      </li>
    </ul>
  );
}
