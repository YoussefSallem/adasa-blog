import { faListUl } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useTranslation } from 'react-i18next';

type BlogContentProps = {
  content: string;
};

export default function BlogContent({ content }: BlogContentProps) {
  const { t } = useTranslation();

  const headings = content
    .split('\n\n')
    .filter((block) => block.startsWith('## '))
    .map((block) => block.replace('## ', ''));

  return (
    <div className="p-6 bg-background-secondary rounded-2xl border border-border-primary">
      <div className="flex items-center gap-2">
        <span className="w-10 h-10 bg-orange-500/10 rounded-xl flex items-center justify-center border border-orange-500/30">
          <FontAwesomeIcon
            icon={faListUl}
            className="text-orange-500"
            aria-hidden="true"
          />
        </span>

        <span className="font-bold text-white">{t('blog content')}</span>
      </div>

      <ul className="mt-5 flex flex-col items-start gap-5">
        {headings.map((h, index) => (
          <li className="flex items-center gap-3" key={index}>
            <span className="flex items-center justify-center w-6 h-6 bg-[#1a1a1a] rounded-lg text-xs font-bold text-neutral-500 group-hover:bg-orange-500/10 group-hover:text-orange-500 transition-colors">
              {index + 1}
            </span>

            <span className="text-sm">{h}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
