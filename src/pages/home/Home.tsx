import Hero from '../../components/hero/Hero';
import CategoryExplore from './CategoryExplore';
import LatestArticles from './LatestArticles';
import NewsletterSection from './NewsletterSection';
import Recommended from './Recommended';

export default function Home() {
  return (
    <>
      <Hero />
      <Recommended />
      <CategoryExplore />
      <LatestArticles />
      <NewsletterSection />
    </>
  );
}
