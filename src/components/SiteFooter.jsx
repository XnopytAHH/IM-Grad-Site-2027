import { siteInfo } from '../content/siteInfo';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-top section-wrap">
        <a
          href="#top"
          className="back-to-top"
          onClick={(event) => {
            event.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          Back to top
        </a>
      </div>

      <div className="footer-wordmark section-wrap" aria-hidden="true">
        IM Grad Show <em>’27</em>
      </div>

      <div className="footer-bottom section-wrap">
        <span>{siteInfo.copyright}</span>
      </div>
    </footer>
  );
}
