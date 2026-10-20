import CategoryExplore from './CategoryExplore';
import LatestArticles from './LatestArticles';
import NewsletterSection from './NewsletterSection';
import Recommended from './Recommended';

export default function Home() {
  return (
    <>
      <Recommended />
      <CategoryExplore />
      <LatestArticles />
      <NewsletterSection />
    </>
  );
}
