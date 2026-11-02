import { useEffect, useRef } from 'react';
import { eventDetails } from '../content/eventDetails';
import { siteInfo } from '../content/siteInfo';

// 2027-02-19T09:00:00+08:00 -> 20270219T010000Z (the UTC format calendars expect)
const toCalendarTime = (iso) =>
  new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

const escapeIcsText = (text) =>
  text.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');

function buildEvent() {
  const pageUrl = `${window.location.origin}${window.location.pathname}#event`;
  return {
    title: siteInfo.showName,
    start: siteInfo.startsAt,
    end: siteInfo.endsAt,
    location: `${siteInfo.venueName}, ${siteInfo.venueAddress}`,
    details: `${siteInfo.school} ${siteInfo.course} Graduation Showcase. ${eventDetails.admission}.\n\nEvent details: ${pageUrl}`,
    url: pageUrl,
  };
}

function calendarOptions() {
  const event = buildEvent();
  const params = (entries) => new URLSearchParams(entries).toString();

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//IM Grad Show 2027//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:im-grad-show-2027-${toCalendarTime(event.start)}@np-immersive-media`,
    `DTSTAMP:${toCalendarTime(new Date().toISOString())}`,
    `DTSTART:${toCalendarTime(event.start)}`,
    `DTEND:${toCalendarTime(event.end)}`,
    `SUMMARY:${escapeIcsText(event.title)}`,
    `DESCRIPTION:${escapeIcsText(event.details)}`,
    `LOCATION:${escapeIcsText(event.location)}`,
    `URL:${event.url}`,
    // A reminder the day before.
    'BEGIN:VALARM',
    'TRIGGER:-P1D',
    'ACTION:DISPLAY',
    `DESCRIPTION:${escapeIcsText(event.title)} is tomorrow`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const outlookParams = params({
    subject: event.title,
    startdt: event.start,
    enddt: event.end,
    location: event.location,
    body: event.details,
  });

  return [
    {
      label: 'Google Calendar',
      href: `https://calendar.google.com/calendar/render?${params({
        action: 'TEMPLATE',
        text: event.title,
        dates: `${toCalendarTime(event.start)}/${toCalendarTime(event.end)}`,
        details: event.details,
        location: event.location,
      })}`,
    },
    {
      label: 'Apple Calendar',
      href: `data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`,
      download: 'im-grad-show-2027.ics',
    },
    {
      label: 'Outlook',
      href: `https://outlook.office.com/calendar/0/action/compose?${outlookParams}`,
    },
  ];
}

function CalendarIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
      <path d="M3.5 10h17M8 3v4M16 3v4" strokeLinecap="round" />
    </svg>
  );
}

// "Save the date" popup: add the show to Google, Apple or Outlook calendars.
export default function SaveTheDateDialog({ isOpen, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
    document.body.classList.toggle('dialog-open', isOpen);
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      className="save-date"
      aria-labelledby="save-date-title"
      onClose={onClose}
      // Clicking the dimmed area outside the panel closes it.
      onClick={(event) => event.target === event.currentTarget && onClose()}
    >
      {isOpen && (
        <div className="save-date-panel">
          <button className="save-date-close" aria-label="Close" onClick={onClose}>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>

          <span className="eyebrow">Save the date</span>
          <h2 id="save-date-title">{siteInfo.showName}</h2>
          <dl className="save-date-summary">
            <div>
              <dt>When</dt>
              <dd>
                {siteInfo.date} · {eventDetails.showHours}
              </dd>
            </div>
            <div>
              <dt>Where</dt>
              <dd>{siteInfo.venueName}</dd>
            </div>
          </dl>

          <p className="save-date-prompt">Add it to your calendar</p>
          <ul className="save-date-options">
            {calendarOptions().map((option) => (
              <li key={option.label}>
                <a
                  href={option.href}
                  {...(option.download
                    ? { download: option.download }
                    : { target: '_blank', rel: 'noopener noreferrer' })}
                  onClick={onClose}
                >
                  <span className="save-date-option-icon">
                    <CalendarIcon />
                  </span>
                  <strong>{option.label}</strong>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </dialog>
  );
}
