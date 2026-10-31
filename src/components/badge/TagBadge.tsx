import { useTranslation } from 'react-i18next';

type TagBadgeProp = {
  tagName: string;
};

export default function TagBadge({ tagName }: TagBadgeProp) {
  const { t } = useTranslation();

  return (
    <span className="px-4 py-2 bg-[#1a1a1a] text-neutral-400 text-sm rounded-full border border-border-primary hover:border-orange-500/50 hover:text-orange-500 transition-colors">
      #{t(tagName)}
    </span>
  );
}
