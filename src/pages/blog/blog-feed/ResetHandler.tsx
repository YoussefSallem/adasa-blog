import { faX } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useTranslation } from 'react-i18next';

interface ResetHandlerProps {
  hasActiveFilters: boolean;
  onReset: () => void;
}

export default function ResetHandler({
  hasActiveFilters,
  onReset,
}: ResetHandlerProps) {
  const { t } = useTranslation();

  return (
    <>
      {hasActiveFilters && (
        <button
          className="cursor-pointer text-sm text-neutral-500 hover:text-orange-500 flex items-center gap-2 transition-colors"
          onClick={onReset}
        >
          <FontAwesomeIcon icon={faX} className="w-2.5! h-2.5" />

          {t('remove filter')}
        </button>
      )}
    </>
  );
}
