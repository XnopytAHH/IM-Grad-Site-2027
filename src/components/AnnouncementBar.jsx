import PageLink from './PageLink';
import { siteInfo } from '../content/siteInfo';

export default function AnnouncementBar({ goToPage, onDismiss }) {
  return (
    <div className="announcement-bar" role="region" aria-label="Announcement">
      <span className="announcement-icon" aria-hidden="true">
        ✳
      </span>
      <span>{siteInfo.announcement}</span>
      <PageLink to="event" goToPage={goToPage} className="announcement-link">
        Save the date!
      </PageLink>
      <button
        className="announcement-dismiss"
        aria-label="Dismiss announcement"
        onClick={onDismiss}
      >
        ×
      </button>
    </div>
  );
}
