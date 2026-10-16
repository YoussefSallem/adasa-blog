import { useTranslation } from 'react-i18next';

interface PostCounterProp {
  count: number;
}

export default function PostCounter({ count }: PostCounterProp) {
  const { t } = useTranslation();

  return (
    <p className="text-neutral-400">
      {t('Fetching')}
      <span className="font-bold text-white"> {count} </span>
      {t('Articles')}
    </p>
  );
}
