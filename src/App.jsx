import { useState } from 'react';
import AnnouncementBar from './components/AnnouncementBar';
import SiteFooter from './components/SiteFooter';
import SiteHeader from './components/SiteHeader';
import GraduatesPage from './pages/GraduatesPage';
import HomePage from './pages/home/HomePage';
import JudgesPage from './pages/JudgesPage';

const pages = {
  home: HomePage,
  graduates: GraduatesPage,
  judges: JudgesPage,
};

function getPageFromUrl() {
  const pageName = window.location.hash.replace('#', '');
  return pageName in pages ? pageName : 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState(getPageFromUrl);
  const [isAnnouncementVisible, setIsAnnouncementVisible] = useState(true);

  function goToPage(pageName) {
    setCurrentPage(pageName);
    window.history.replaceState(null, '', `#${pageName}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const CurrentPage = pages[currentPage];

  return (
    <>
      {isAnnouncementVisible && (
        <AnnouncementBar onDismiss={() => setIsAnnouncementVisible(false)} />
      )}
      <SiteHeader currentPage={currentPage} goToPage={goToPage} />
      <CurrentPage goToPage={goToPage} />
      <SiteFooter goToPage={goToPage} />
    </>
  );
}
