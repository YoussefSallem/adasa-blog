import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useTranslation } from 'react-i18next';

interface BlogSearchProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export default function BlogSearch({
  searchQuery,
  onSearchChange,
}: BlogSearchProps) {
  const { t } = useTranslation();
  return (
    <div className="relative w-full sm:w-fit">
      <input
        type="search"
        name=""
        id=""
        className="w-full sm:w-60 bg-background-secondary py-3 px-4.5 border border-neutral-700 rounded-lg focus:outline-orange-500 text-sm peer"
        placeholder={t('search articles...')}
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
      />

      <FontAwesomeIcon
        icon={faMagnifyingGlass}
        className="w-3 absolute inset-e-3 bottom-3.5 text-neutral-600 peer-focus:text-transparent"
      />
    </div>
  );
}
