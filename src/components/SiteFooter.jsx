import PageLink from './PageLink';
import SiteLogo from './SiteLogo';
import { scrollToVisit } from '../utils/scrollToVisit';
import { siteInfo } from '../content/siteInfo';

export default function SiteFooter({ goToPage }) {
  return (
    <footer className="site-footer">
      <div className="footer-main section-wrap">
        <div className="footer-about">
          <SiteLogo goToPage={goToPage} showTagline={false} />
          <p>{siteInfo.footerBlurb}</p>
        </div>

        <nav className="footer-column" aria-label="Footer">
          <span className="eyebrow">Explore</span>
          <PageLink to="home" goToPage={goToPage}>
            Home
          </PageLink>
          <PageLink to="graduates" goToPage={goToPage}>
            Graduates
          </PageLink>
          <PageLink to="judges" goToPage={goToPage}>
            Judges
          </PageLink>
          <a href="#visit" onClick={scrollToVisit}>
            Location
          </a>
        </nav>

        <div className="footer-column" id="visit">
          <span className="eyebrow">Visit</span>
          <span>{siteInfo.date}</span>
          <span>{siteInfo.showHours}</span>
          <span>{siteInfo.venueName}</span>
          <span>{siteInfo.venueAddress}</span>
        </div>

        <div className="footer-column">
          <span className="eyebrow">Follow</span>
          {siteInfo.socialLinks.map((link) => (
            <a key={link.label} href={link.url}>
              {link.label}
            </a>
          ))}
        </div>
      </div>

      <div className="footer-wordmark section-wrap" aria-hidden="true">
        IM Grad Show <em>’27</em>
      </div>

      <div className="footer-bottom section-wrap">
        <span>{siteInfo.copyright}</span>
        <a
          href="#top"
          onClick={(event) => {
            event.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}
