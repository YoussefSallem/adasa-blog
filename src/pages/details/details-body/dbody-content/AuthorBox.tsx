import { useTranslation } from 'react-i18next';
import type { Author } from '../../../../data';

type AuthorBoxProps = {
  author: Author;
};

export default function AuthorBox({
  author: { name, avatar, role },
}: AuthorBoxProps) {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col items-center  md:flex-row md:items-center gap-6 p-6 bg-background-secondary border border-border-primary rounded-2xl">
      <figure className="">
        <img
          src={avatar}
          alt=""
          className="w-24 h-24 rounded-2xl object-cover ring-4 ring-orange-500/20"
        />
      </figure>

      <div className="flex flex-col items-start">
        <span className="text-xs text-orange-500 font-semibold uppercase tracking-wider">
          {t('Author')}
        </span>

        <span className="text-xl font-bold text-white mt-1">{name}</span>

        <span className="text-neutral-500 text-sm mb-3">{role}</span>
      </div>
    </div>
  );
}
