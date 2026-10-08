import PageLink from './PageLink';
import { siteInfo } from '../content/siteInfo';

export default function SiteLogo({ goToPage, showTagline = true }) {
  return (
    <PageLink to="home" goToPage={goToPage} className="site-logo">
      <span className="site-logo-mark">IM</span>
      <span className="site-logo-text">
        <span className="site-logo-name">{siteInfo.organisationName}</span>
        {showTagline && <small>{siteInfo.tagline}</small>}
      </span>
    </PageLink>
  );
}
