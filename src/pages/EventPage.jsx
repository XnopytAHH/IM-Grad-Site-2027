import PageIntro from '../components/PageIntro';
import PageLink from '../components/PageLink';
import Picture from '../components/Picture';
import Reveal from '../components/Reveal';
import { eventDetails } from '../content/eventDetails';
import { images } from '../content/images';
import { siteInfo } from '../content/siteInfo';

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

export default function EventPage({ goToPage }) {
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
          eyebrow={`${siteInfo.school} · ${siteInfo.course}`}
          title={
            <>
              Event <em>Details</em>
            </>
          }
          description={eventDetails.intro}
        />

        <Reveal className="event-key-details section-wrap">
          {keyDetails.map((detail) => (
            <div className="event-key-detail" key={detail.label}>
              <span className="eyebrow">{detail.label}</span>
              <strong>{detail.value}</strong>
            </div>
          ))}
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
            <DetailList title="Getting there" items={eventDetails.gettingThere} />
          </div>
        </div>

        <div className="section-wrap event-columns">
          <Reveal className="event-map">
            <Picture src={images.eventMap} alt={`Map to ${siteInfo.venueName}`} />
          </Reveal>
          <div className="event-side">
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
    </main>
  );
}
