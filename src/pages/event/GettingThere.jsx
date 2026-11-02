import Reveal from '../../components/Reveal';
import { eventDetails } from '../../content/eventDetails';
import { siteInfo } from '../../content/siteInfo';

// Singapore MRT line colours, picked by the letters of a station code (e.g. "EW23").
const lineColors = {
  EW: '#009645',
  NS: '#d42e12',
  NE: '#9900aa',
  CC: '#fa9e0d',
  DT: '#005ec4',
  TE: '#9d5b25',
};
const lineColor = (code) => lineColors[code.replace(/\d+$/, '')] ?? 'var(--muted)';

const iconPaths = {
  train: (
    <>
      <rect x="5" y="3" width="14" height="14" rx="3" />
      <path d="M5 11h14M9 21l1.5-4M15 21l-1.5-4" />
      <circle cx="9" cy="14" r="0.6" fill="currentColor" />
      <circle cx="15" cy="14" r="0.6" fill="currentColor" />
    </>
  ),
  bus: (
    <>
      <rect x="4" y="3" width="16" height="15" rx="2.5" />
      <path d="M4 11h16M7 18v2.5M17 18v2.5M8 7h8" />
      <circle cx="8" cy="14.5" r="0.6" fill="currentColor" />
      <circle cx="16" cy="14.5" r="0.6" fill="currentColor" />
    </>
  ),
  car: (
    <>
      <path d="M3.5 15.5V12l2-5h13l2 5v3.5a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1z" />
      <path d="M3.5 12h17M6.5 16.5V19M17.5 16.5V19" />
      <circle cx="7.5" cy="14" r="0.6" fill="currentColor" />
      <circle cx="16.5" cy="14" r="0.6" fill="currentColor" />
    </>
  ),
  campus: (
    <>
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" />
      <circle cx="12" cy="10" r="2.3" />
    </>
  ),
};

function Icon({ name }) {
  return (
    <svg
      className="route-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {iconPaths[name] ?? iconPaths.campus}
    </svg>
  );
}

function BusNumbers({ numbers }) {
  return (
    <ul className="bus-numbers" aria-label="Bus services">
      {numbers.map((number) => (
        <li key={number}>{number}</li>
      ))}
    </ul>
  );
}

function RouteCard({ route }) {
  return (
    <Reveal as="article" className={`route-card route-card-${route.mode}`}>
      <div className="route-card-icon">
        <Icon name={route.mode} />
      </div>

      <div className="route-card-body">
        <h3>{route.label}</h3>
        {route.text && <p>{route.text}</p>}

        {route.routes && (
          <ol className="train-routes">
            {route.routes.map((step) => (
              <li key={step.code}>
                <span className="mrt-station">
                  <span className="mrt-code" style={{ '--mrt-line': lineColor(step.code) }}>
                    {step.code}
                  </span>
                  {step.station}
                </span>
                <span className="train-routes-arrow" aria-hidden="true" />
                <BusNumbers numbers={step.buses} />
              </li>
            ))}
          </ol>
        )}

        {route.buses && <BusNumbers numbers={route.buses} />}

        {route.steps && (
          <ol className="route-steps">
            {route.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        )}

        {route.highlight && (
          <p className="route-highlight">
            <strong>{route.highlight.value}</strong>
            <span>{route.highlight.label}</span>
          </p>
        )}
      </div>
    </Reveal>
  );
}

// A live map of the campus beside one card per way of travelling there.
export default function GettingThere() {
  const query = encodeURIComponent(eventDetails.mapQuery);
  const mapUrl = `https://maps.google.com/maps?q=${query}&z=16&output=embed`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${query}`;
  const openUrl = `https://www.google.com/maps/search/?api=1&query=${query}`;

  return (
    <section className="getting-there" id="getting-there">
      <div className="section-wrap">
        <Reveal className="getting-there-heading">
          <h2>Getting there</h2>
        </Reveal>

        <div className="getting-there-layout">
          <Reveal className="venue-map">
            <iframe
              src={mapUrl}
              title={`Map of ${siteInfo.venueName}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="venue-card">
              <span className="eyebrow">Venue</span>
              <h3>{siteInfo.venueName}</h3>
              <p>{siteInfo.venueAddress}</p>
              <div className="venue-card-actions">
                <a
                  className="button button-gold"
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get directions
                </a>
                <a
                  className="button button-outline"
                  href={openUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>
          </Reveal>

          <div className="route-cards">
            {eventDetails.gettingThere.map((route) => (
              <RouteCard key={route.label} route={route} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
