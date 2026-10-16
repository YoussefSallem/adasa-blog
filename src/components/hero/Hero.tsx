import { useLocation } from 'react-router-dom';
import AboutHero from './AboutHero';
import BlogHero from './BlogHero';
import DotGrid from './DotGrid';
import HomeHero from './HomeHero';

export default function Hero() {
  const { pathname } = useLocation();

  const renderHero = () => {
    switch (pathname) {
      case '/blog':
        return <BlogHero />;
      case '/about':
        return <AboutHero />;
      case '/':
      default:
        return <HomeHero />;
    }
  };

  return (
    <section className="hero bg-background-secondary">
      <DotGrid
        dotSize={5}
        gap={15}
        baseColor="#2F293A"
        activeColor="#c2410c"
        proximity={120}
        shockRadius={250}
        shockStrength={1}
        resistance={750}
        returnDuration={1.5}
        className="w-full"
      />

      <div className="hero-overlay"></div>

      <div className="hero-content text-neutral-content text-center py-10">
        {renderHero()}
      </div>
    </section>
  );
}
