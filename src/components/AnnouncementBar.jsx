import { scrollToVisit } from '../utils/scrollToVisit';
import { siteInfo } from '../content/siteInfo';

export default function AnnouncementBar({ onDismiss }) {
  return (
    <div className="announcement-bar" role="region" aria-label="Announcement">
      <span className="announcement-icon" aria-hidden="true">
        ✳
      </span>
      <span>{siteInfo.announcement}</span>
      <a href="#visit" className="announcement-link" onClick={scrollToVisit}>
        Save the date! <span aria-hidden="true">↗</span>
      </a>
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
