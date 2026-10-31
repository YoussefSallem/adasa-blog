import { faLink, faShareNodes } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useTranslation } from 'react-i18next';
import SocialBox from '../../../../components/boxes/SocialBox';
import {
  faLinkedinIn,
  faWhatsapp,
  faXTwitter,
} from '@fortawesome/free-brands-svg-icons';

export default function ShareBox() {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col gap-6 items-start sm:flex-row sm:justify-between sm:items-center p-6 bg-background-secondary border border-border-primary rounded-2xl">
      <div className="flex items-center gap-3">
        <span className="flex justify-center items-center w-10 h-10 bg-orange-500/10 rounded-xl border border-orange-500/30">
          <FontAwesomeIcon
            icon={faShareNodes}
            className="text-orange-500"
            aria-hidden="true"
          />
        </span>

        <span className="capitalize font-bold text-white">
          {t('share blog')}
        </span>
      </div>

      <div className="flex items-center gap-2.5">
        <SocialBox icon={faXTwitter} href="" hoverBg="hover:bg-[#1da1f2]" />
        <SocialBox icon={faLinkedinIn} href="" hoverBg="hover:bg-[#0077b5]" />
        <SocialBox icon={faWhatsapp} href="" hoverBg="hover:bg-[#25d366]" />
        <SocialBox icon={faLink} href="/" />
      </div>
    </div>
  );
}
