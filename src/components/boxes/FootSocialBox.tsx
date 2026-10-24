import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

interface SocialBoxProps {
  icon: IconDefinition;
  link: string;
}
export default function SocialBox({ icon, link }: SocialBoxProps) {
  return (
    <a
      href={link}
      target="_blank"
      className="bg-background-secondary w-10 h-10 rounded-lg border border-neutral-800 flex justify-center items-center btn hover:bg-orange-500 transition-transform duration-300 hover:scale-115 group"
    >
      <FontAwesomeIcon
        icon={icon}
        className="text-neutral-200 group-hover:text-white text-lg transition-transform duration-400 group-hover:scale-115"
      />
    </a>
  );
}
