import { siteInfo } from '../content/siteInfo';

export default function AnnouncementBar({ onSaveTheDate, onDismiss }) {
  return (
    <div className="announcement-bar" role="region" aria-label="Announcement">
      <span className="announcement-icon" aria-hidden="true">
        ✳
      </span>
      <span>{siteInfo.announcement}</span>
      <button className="announcement-link" onClick={onSaveTheDate}>
        Save the date!
      </button>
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
