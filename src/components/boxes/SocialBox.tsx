import { type IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

type SocialBoxProps = {
  icon: IconDefinition;
  hoverBg?: string;
  hoverTxt?: string;
  href: string;
};

export default function SocialBox({
  icon,
  hoverBg = 'hover:bg-orange-500',
  hoverTxt = 'hover:text-white',
  href,
}: SocialBoxProps) {
  return (
    <a
      href={href}
      className={`cursor-pointer w-9 h-9 bg-border-primary rounded-lg flex items-center justify-center text-neutral-500 ${hoverBg} ${hoverTxt} transition-colors duration-300`}
    >
      <FontAwesomeIcon icon={icon} className="" />
    </a>
  );
}
