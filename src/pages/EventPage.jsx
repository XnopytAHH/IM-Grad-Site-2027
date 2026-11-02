import PageIntro from '../components/PageIntro';
import PageLink from '../components/PageLink';
import Picture from '../components/Picture';
import Reveal from '../components/Reveal';
import { eventDetails } from '../content/eventDetails';
import { images } from '../content/images';
import { siteInfo } from '../content/siteInfo';
import GettingThere from './event/GettingThere';

function DetailList({ title, items }) {
  return (
    <Reveal className="event-block">
      <h2>{title}</h2>
      <dl className="event-list">
        {items.map((item) => (
          <div key={item.label}>
            <dt>{item.label}</dt>
            <dd>{item.text}</dd>
          </div>
        ))}
      </dl>
    </Reveal>
  );
}

export default function EventPage({ goToPage, onSaveTheDate }) {
  const keyDetails = [
    { label: 'Date', value: siteInfo.date },
    { label: 'Time', value: eventDetails.showHours },
    { label: 'Venue', value: siteInfo.venueName },
    { label: 'Address', value: siteInfo.venueAddress },
  ];

  return (
    <main>
      <section className="event-hero">
        <PageIntro
          eyebrow={`${siteInfo.school} ${siteInfo.course} Graduation Showcase`}
          title={
            <>
              Event <em>Details</em>
            </>
          }
        />

        <Reveal className="event-key-details section-wrap">
          {keyDetails.map((detail) => (
            <div className="event-key-detail" key={detail.label}>
              <span className="eyebrow">{detail.label}</span>
              <strong>{detail.value}</strong>
            </div>
          ))}
        </Reveal>

        <Reveal className="event-save-date">
          <button className="button button-gold" onClick={onSaveTheDate}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
              <path d="M3.5 10h17M8 3v4M16 3v4" strokeLinecap="round" />
            </svg>
            Save the date
          </button>
        </Reveal>
      </section>

      <section className="event-body">
        <div className="section-wrap event-columns">
          <Reveal className="event-block">
            <h2>Programme</h2>
            <ol className="event-programme">
              {eventDetails.programme.map((item, index) => (
                <li key={index}>
                  <span className="event-programme-time">{item.time}</span>
                  <span>
                    <strong>{item.title}</strong>
                    <small>{item.note}</small>
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>

          <div className="event-side">
            <Reveal className="event-photo">
              <Picture src={images.eventVenue} alt={siteInfo.venueName} />
            </Reveal>
            <DetailList
              title="Good to know"
              items={[
                { label: 'Admission', text: eventDetails.admission },
                ...eventDetails.goodToKnow,
              ]}
            />
            <Reveal className="event-cta">
              <PageLink to="graduates" goToPage={goToPage} className="button button-gold">
                Meet the nominees
              </PageLink>
            </Reveal>
          </div>
        </div>
      </section>

      <GettingThere />
    </main>
  );
}
