import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

export default function BrowseMore() {
  const { t } = useTranslation();

  return (
    <div className="p-6 bg-linear-to-br from-orange-500/10 to-yellow-500/5 rounded-2xl border border-orange-500/20 flex flex-col items-center gap-1">
      <div className="w-14 h-14 bg-orange-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
        <FontAwesomeIcon
          icon={faEnvelope}
          aria-hidden="true"
          className="text-orange-500 text-xl"
        />
      </div>

      <h3 className="font-bold text-white mb-2">
        {t(`Don't miss our latest`)}
      </h3>

      <p className="text-neutral-400 text-sm mb-4">
        {t(`Subscribe to get latest blogs`)}
      </p>

      <Link
        to="/blog"
        className="w-full py-3 bg-orange-500 text-white font-semibold rounded-xl hover:bg-orange-600 transition-colors text-center capitalize"
      >
        {t(`browse more`)}
      </Link>
    </div>
  );
}
