import { useEffect, useState } from 'react';
import AnnouncementBar from './components/AnnouncementBar';
import Curtain from './components/Curtain';
import SaveTheDateDialog from './components/SaveTheDateDialog';
import SiteFooter from './components/SiteFooter';
import SiteHeader from './components/SiteHeader';
import EventPage from './pages/EventPage';
import GraduatePage from './pages/GraduatePage';
import GraduatesPage from './pages/GraduatesPage';
import HomePage from './pages/home/HomePage';
import JudgesPage from './pages/JudgesPage';

const pages = {
  home: HomePage,
  event: EventPage,
  graduates: GraduatesPage,
  graduate: GraduatePage,
  judges: JudgesPage,
};

// The address looks like `#graduates` or `#graduate/IM01-03` (page name, then an optional id).
function getRouteFromUrl() {
  const [pageName, param] = window.location.hash.replace('#', '').split('/');
  return pageName in pages ? { pageName, param } : { pageName: 'home' };
}

export default function App() {
  const [route, setRoute] = useState(getRouteFromUrl);
  const [isAnnouncementVisible, setIsAnnouncementVisible] = useState(true);
  const [isSaveTheDateOpen, setIsSaveTheDateOpen] = useState(false);
  const openSaveTheDate = () => setIsSaveTheDateOpen(true);

  useEffect(() => {
    function handleHashChange() {
      setRoute(getRouteFromUrl());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // `path` is a page name, optionally followed by an id: `graduate/IM01-03`.
  // Changing the hash adds a history entry, so the browser's back button works.
  function goToPage(path) {
    if (window.location.hash === `#${path}`) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.location.hash = path;
    }
  }

  const CurrentPage = pages[route.pageName];
  const highlightedPage = route.pageName === 'graduate' ? 'graduates' : route.pageName;

  return (
    <>
      <Curtain />
      {isAnnouncementVisible && (
        <AnnouncementBar
          onSaveTheDate={openSaveTheDate}
          onDismiss={() => setIsAnnouncementVisible(false)}
        />
      )}
      <SiteHeader currentPage={highlightedPage} goToPage={goToPage} />
      <CurrentPage goToPage={goToPage} param={route.param} onSaveTheDate={openSaveTheDate} />
      <SiteFooter />
      <SaveTheDateDialog
        isOpen={isSaveTheDateOpen}
        onClose={() => setIsSaveTheDateOpen(false)}
      />
    </>
  );
}
