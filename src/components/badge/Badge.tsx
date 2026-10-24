import { useTranslation } from 'react-i18next';

interface BadgeProps {
  text: string;
  width: string;
}

export default function Badge({ text, width }: BadgeProps) {
  const { t } = useTranslation();
  return (
    <span
      className={`badge bg-brand-accent/20 ${width} h-5 py-4 px-4 rounded-2xl felx items-center gap-3 border border-orange-500`}
    >
      <span className="text-orange-400 capitalize">{t(`${text}`)}</span>
    </span>
  );
}
