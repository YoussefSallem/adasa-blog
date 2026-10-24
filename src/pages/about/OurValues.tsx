import { useTranslation } from 'react-i18next';
import ValueBox from '../../components/boxes/ValueBox';
import {
  faArrowsRotate,
  faBolt,
  faBullseye,
  faHandshake,
} from '@fortawesome/free-solid-svg-icons';

export default function OurValues() {
  const { t } = useTranslation();

  return (
    <section className="py-15 bg-background-secondary border-y border-border-primary">
      <div className="app-container flex flex-col items-center gap-10">
        <div className="flex flex-col gap-2">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 flex items-center justify-center gap-3">
            <span className="w-1.5 h-8 bg-linear-to-b from-orange-500 to-yellow-500 rounded-full"></span>

            {t('Our Values')}

            <span className="w-1.5 h-8 bg-linear-to-b from-orange-500 to-yellow-500 rounded-full"></span>
          </h2>

          <p className="text-lg text-neutral-400 max-w-2xl">
            {t('The principles behind everything we capture')}
          </p>
        </div>

        <div className="w-full grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <ValueBox
            icon={faBullseye}
            firstText="quality first"
            secondText="Thoughtful and expertly written content"
          />

          <ValueBox
            icon={faBolt}
            firstText="practical focus"
            secondText="Real-world examples you can apply today"
          />

          <ValueBox
            icon={faHandshake}
            firstText="community"
            secondText="Learn with thousands of photographers"
          />

          <ValueBox
            icon={faArrowsRotate}
            firstText="always updated"
            secondText="The latest trends and best practices"
          />
        </div>
      </div>
    </section>
  );
}
