import { faTags } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useTranslation } from 'react-i18next';
import TagBadge from '../../../../components/badge/TagBadge';

type TagsBoxProps = {
  tags: string[];
};

export default function TagsBox({ tags }: TagsBoxProps) {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col gap-6 p-6 bg-background-secondary border border-border-primary rounded-2xl">
      <div className="flex items-center gap-3">
        <span className="flex justify-center items-center w-10 h-10 bg-orange-500/10 rounded-xl border border-orange-500/30">
          <FontAwesomeIcon
            icon={faTags}
            className="text-orange-500"
            aria-hidden="true"
          />
        </span>

        <span className="capitalize font-bold text-white">{t('tags')}</span>
      </div>

      <div className="flex flex-wrap justify-start items-center gap-3">
        {tags.map((t, index) => (
          <TagBadge tagName={t} key={index} />
        ))}
      </div>
    </div>
  );
}
