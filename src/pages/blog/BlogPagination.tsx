import {
  faAngleLeft,
  faAngleRight,
  faAnglesLeft,
  faAnglesRight,
} from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useTranslation } from 'react-i18next';

interface BlogPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function BlogPagination({
  currentPage,
  totalPages,
  onPageChange,
}: BlogPaginationProps) {
  const { t, i18n } = useTranslation();

  const isRTL = i18n.dir() === 'rtl';

  // One Page Left:
  const isOPL = totalPages - currentPage == 1 || totalPages - currentPage == 0;
  const isP2 = currentPage > 2;

  if (totalPages <= 1) return null;

  return (
    <>
      <div className="self-center join felx items-center gap-1.5">
        {/* PREV BTN */}
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="hidden sm:block join-item btn btn-sm cursor-pointer disabled:opacity-40 bg-background-secondary rounded-xl min-w-11 h-11 font-medium "
        >
          <FontAwesomeIcon
            icon={faAnglesLeft}
            className={`w-3 ${isRTL ? 'rotate-180' : ''} ${isP2 ? '' : 'hidden!'}`}
          />
          <FontAwesomeIcon
            icon={faAngleLeft}
            className={`w-3 ${isRTL ? 'rotate-180' : ''} ${isP2 ? 'hidden!' : ''}`}
          />
        </button>

        {/* PAGINATION PAGES */}
        {Array.from({ length: totalPages }, (_, index) => index + 1).map(
          (page) => (
            <button
              key={page}
              onClick={() => onPageChange(page)}
              className={`join-item btn btn-sm bg-background-secondary rounded-xl min-w-11 h-11 font-medium ${
                currentPage === page
                  ? 'bg-orange-500 text-white border-orange-500'
                  : ''
              }`}
            >
              {page}
            </button>
          ),
        )}

        {/* NEXT BTN */}
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="hidden sm:block join-item btn btn-sm cursor-pointer disabled:opacity-40 bg-background-secondary rounded-xl min-w-11 h-11 font-medium"
        >
          <FontAwesomeIcon
            icon={faAnglesRight}
            className={`w-3 ${isRTL ? 'rotate-180' : ''} ${isOPL ? 'hidden!' : ''}`}
          />

          <FontAwesomeIcon
            icon={faAngleRight}
            className={`w-3 ${isRTL ? 'rotate-180' : ''} ${isOPL ? '' : 'hidden!'}`}
          />
        </button>
      </div>

      <span className="self-center text-neutral-500 text-sm">
        {`${t('page')} ${currentPage} ${t('of')} ${totalPages}`}
      </span>
    </>
  );
}
