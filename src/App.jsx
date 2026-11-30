import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PhilosophyStats from './components/PhilosophyStats';
import PortfolioSection from './components/PortfolioSection';
import LightboxModal from './components/LightboxModal';
import CinemaSection from './components/CinemaSection';
import FilmModal from './components/FilmModal';
import ServicesSection from './components/ServicesSection';
import CollectionsSection from './components/CollectionsSection';
import LoveNotesSection from './components/LoveNotesSection';
import FaqSection from './components/FaqSection';
import InquirySection from './components/InquirySection';
import Footer from './components/Footer';

export default function App() {
  const [lightboxState, setLightboxState] = useState({
    items: [],
    activeIndex: null,
  });
  const [activeFilm, setActiveFilm] = useState(null);
  const [selectedCollection, setSelectedCollection] = useState(null);

  const scrollToInquiry = () => {
    document.getElementById('inquiry')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToStories = () => {
    document.getElementById('stories')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOpenLightbox = (items, index) => {
    setLightboxState({ items, activeIndex: index });
  };

  const handleCloseLightbox = () => {
    setLightboxState((prev) => ({ ...prev, activeIndex: null }));
  };

  const handleNavigateLightbox = (nextIndex) => {
    setLightboxState((prev) => ({ ...prev, activeIndex: nextIndex }));
  };

  const handleSelectCollection = (collection) => {
    setSelectedCollection({ ...collection, selectedAt: Date.now() });
    scrollToInquiry();
  };

  return (
    <div id="top" className="min-h-screen bg-[#11100F] text-[#F5EFE6]">
      <Navbar onBookClick={scrollToInquiry} />

      <main>
        <Hero onCheckDates={scrollToInquiry} onExploreStories={scrollToStories} />

        <PhilosophyStats />

        <PortfolioSection onSelectPhoto={handleOpenLightbox} />

        <CinemaSection onPlayFilm={(film) => setActiveFilm(film)} />

        <ServicesSection />

        <CollectionsSection onSelectCollection={handleSelectCollection} />

        <LoveNotesSection />

        <FaqSection />

        <InquirySection preselectedCollection={selectedCollection} />
      </main>

      <Footer />

      <LightboxModal
        items={lightboxState.items}
        activeIndex={lightboxState.activeIndex}
        onClose={handleCloseLightbox}
        onNavigate={handleNavigateLightbox}
      />

      <FilmModal
        film={activeFilm}
        onClose={() => setActiveFilm(null)}
        onInquire={scrollToInquiry}
      />
    </div>
  );
}
