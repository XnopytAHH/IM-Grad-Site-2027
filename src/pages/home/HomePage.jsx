import ChairMessage from './ChairMessage';
import FeaturedNominees from './FeaturedNominees';
import HeroSection from './HeroSection';

export default function HomePage({ goToPage }) {
  return (
    <main>
      <HeroSection goToPage={goToPage} />
      <ChairMessage />
      <FeaturedNominees goToPage={goToPage} />
    </main>
  );
}
