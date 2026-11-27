import { useCallback, useState } from 'react';
import { AtelierStory } from './components/AtelierStory';
import { CampaignBanner } from './components/CampaignBanner';
import { CategoryBento } from './components/CategoryBento';
import { EditorialMarquee } from './components/EditorialMarquee';
import { Hero } from './components/Hero';
import { LookbookFilmstrip } from './components/LookbookFilmstrip';
import { Navbar } from './components/Navbar';
import { Preloader } from './components/Preloader';
import { RunwayShowcase } from './components/RunwayShowcase';
import type { LookCategory } from './data/showcase';

export function App() {
  const [activeLookIndex, setActiveLookIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState<LookCategory>('All');

  const jumpToRunwayLook = useCallback((index: number) => {
    setActiveCategory('All');
    setActiveLookIndex(index);
    document.getElementById('runway')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleExplorePillar = useCallback(
    (category: LookCategory, lookIndex: number) => {
      setActiveCategory(category);
      setActiveLookIndex(lookIndex);
      document.getElementById('runway')?.scrollIntoView({ behavior: 'smooth' });
    },
    [],
  );

  return (
    <div className="min-h-screen bg-[#FAF6EE] text-[#1E1916]">
      <Preloader />
      <Navbar />
      <main>
        <Hero onSelectLook={jumpToRunwayLook} />
        <EditorialMarquee />
        <CampaignBanner />
        <RunwayShowcase
          activeLookIndex={activeLookIndex}
          activeCategory={activeCategory}
          onSelectLook={setActiveLookIndex}
          onSelectCategory={setActiveCategory}
        />
        <CategoryBento onExplorePillar={handleExplorePillar} />
        <LookbookFilmstrip
          activeLookIndex={activeLookIndex}
          onSelectLook={jumpToRunwayLook}
        />
        <AtelierStory />
      </main>
    </div>
  );
}

export default App;
