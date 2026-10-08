import PageLink from './PageLink';
import SiteLogo from './SiteLogo';
import { scrollToVisit } from '../utils/scrollToVisit';

const navigationLinks = [
  { page: 'home', label: 'Home' },
  { page: 'graduates', label: 'Graduates' },
  { page: 'judges', label: 'Judges' },
];

export default function SiteHeader({ currentPage, goToPage }) {
  return (
    <header className="site-header">
      <SiteLogo goToPage={goToPage} />

      <nav aria-label="Main navigation">
        {navigationLinks.map((link) => (
          <PageLink
            key={link.page}
            to={link.page}
            goToPage={goToPage}
            className={currentPage === link.page ? 'is-current' : ''}
          >
            {link.label}
          </PageLink>
        ))}
        <a href="#visit" onClick={scrollToVisit}>
          Location
        </a>
      </nav>
    </header>
  );
}
