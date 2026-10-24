import {
  faGithub,
  faSquareLinkedin,
  faXTwitter,
} from '@fortawesome/free-brands-svg-icons';
import { faCheck } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import type { Author } from '../../data';
import SocialBox from './SocialBox';

type WriterBoxProps = {
  author: Author;
};

export default function WriterBox({
  author: { avatar, name, role },
}: WriterBoxProps) {
  return (
    <div className="w-full group bg-background-secondary rounded-2xl p-6 text-center border border-border-primary hover:border-orange-500/30 transition-all duration-300 flex flex-col items-center gap-5">
      <figure className="relative w-24 h-24 rounded-full object-cover ring-4 ring-border-primary group-hover:ring-orange-500/30 transition-all">
        <img
          src={avatar}
          alt="writer-img"
          className="w-full overflow-hidden rounded-full"
        />

        <span className="absolute inset-s-1 -bottom-1 w-6 h-6 bg-orange-500 rounded-full border-2 border-background-secondary flex items-center justify-center">
          <FontAwesomeIcon
            icon={faCheck}
            className="text-white w-2.5! h-2.5!"
          />
        </span>
      </figure>

      <h3 className="font-bold text-white text-lg">{name}</h3>

      <p className="text-orange-500 text-sm font-medium">{role}</p>

      <div className="flex items-center gap-3">
        <SocialBox
          href="https://www.linkedin.com/"
          icon={faSquareLinkedin}
          hoverBg="hover:bg-blue-500"
          hoverTxt="hover:text-white"
        />

        <SocialBox
          href="https://github.com/YoussefSallem"
          icon={faGithub}
          hoverBg="hover:bg-yellow-500"
          hoverTxt="hover:text-black"
        />

        <SocialBox
          href="https://x.com/"
          icon={faXTwitter}
          hoverBg="hover:bg-slate-800"
          hoverTxt="hover:text-white"
        />
      </div>
    </div>
  );
}
