import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

export default function CTA() {
  const { t } = useTranslation();

  return (
    <section className="py-15 bg-linear-to-br from-orange-600 via-orange-500 to-yellow-500">
      <div className="app-container flex flex-col items-center gap-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white">
          {t('Got questions? Let’s talk!')}
        </h2>

        <p className="text-lg text-white/80 mb-8 max-w-2xl">
          {t(
            'We’d love to hear from you. Whether you have a question about our content, want to contribute, or just want to say hello, feel free to reach out.',
          )}
        </p>

        <div className="w-full sm:w-fit grid grid-cols-1 sm:grid-cols-2 gap-7">
          <a
            href="mailto:hello@adasah.com"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-background-primary text-white font-semibold rounded-xl hover:bg-neutral-900 transition-all duration-300 hover:-translate-y-0.5"
          >
            <span className="capitalize">{t('contact us')}</span>
            <FontAwesomeIcon icon={faEnvelope} />
          </a>

          <Link
            to="/blog"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent border-2 border-white/40 text-white font-semibold rounded-xl hover:bg-white hover:text-black transition-all duration-300 capitalize"
          >
            {t('browse blogs')}
          </Link>
        </div>
      </div>
    </section>
  );
}
