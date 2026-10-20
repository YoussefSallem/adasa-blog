import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useTranslation } from 'react-i18next';
import { posts } from '../../data';

export default function NewsletterSection() {
  const { t } = useTranslation();

  return (
    <section className="py-15 border-t border-border-primary">
      <div className="app-container flex justify-center items-center">
        <div className="w-150 bg-background-secondary rounded-3xl border border-border-primary py-8 md:py-12 lg:py-16 px-8 flex flex-col items-center text-center gap-4">
          {/* TOP ICON */}
          <div className="w-16 h-16 bg-linear-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <FontAwesomeIcon
              icon={faEnvelope}
              className="w-8! h-8! text-white"
            />
          </div>

          {/* SUBSCRIPE CALL */}
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            {t('Subscribe to')}
            {` `}
            <span className="bg-linear-to-r from-orange-600 from-25% via-orange-500 via-50% to-orange-400 to-25% bg-clip-text text-transparent">
              {t('our newsletter')}
            </span>
          </h2>

          <p className="text-neutral-400 text-md">
            {t(
              'Get exclusive photography tips and new tutorials straight to your inbox.',
            )}
          </p>

          {/* EMAIL INPUT */}
          <form className="w-full sm:w-fit flex flex-col sm:flex-row items-center gap-5">
            <input
              type="email"
              name="email"
              id="email"
              className="w-full sm:w-60 bg-background-primary px-8 py-4 border border-neutral-700 rounded-lg focus:outline-orange-500 text-sm text-center"
              placeholder={t('please enter your email')}
            />

            <button className="w-full sm:w-fit cursor-pointer px-8 py-4 bg-linear-to-r from-orange-500 to-orange-600 text-white font-semibold rounded-xl hover:from-orange-600 hover:to-orange-700 transition-all duration-300">
              {t('Subscribe Now')}
            </button>
          </form>

          {/* FOOTER */}
          <div className="grid grid-cols-2 sm:grid-cols-12 gap-y-5 sm:gap-1 items-center text-sm text-neutral-500 text-center">
            <figure className="flex items-center -space-x-2 sm:col-span-2">
              {posts.slice(0, 3).map((post) => (
                <img
                  src={post.author.avatar}
                  alt="author-avatar"
                  key={post.id}
                  className="w-8 h-8 rounded-full border-2 border-background-secondary"
                />
              ))}
            </figure>

            <p className="sm:col-span-4">
              {t('Join')}
              {` `}
              <span className="text-white">{t('+10,000')}</span>
              {` `}
              {t('photographers')}
            </p>

            <span className="text-start sm:col-span-2">{t('No spam')}</span>

            <span className="sm:col-span-4">{t('Cancel anytime')}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
