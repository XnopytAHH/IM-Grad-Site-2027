import Reveal from './Reveal';

// A framed card with a placeholder portrait, used for graduates and featured projects.
export default function NomineeCard({
  eyebrow,
  title,
  subtitle,
  imageLabel = 'Portrait · 3:4',
  isFeatured = false,
}) {
  return (
    <Reveal as="article" className={`nominee-card ${isFeatured ? 'is-featured' : ''}`}>
      <div className="nominee-portrait">
        <span className="silhouette" aria-hidden="true" />
        <span className="image-label">{imageLabel}</span>
      </div>

      <div className="nominee-caption">
        <div>
          <span className="nominee-eyebrow">{eyebrow}</span>
          <h3>{title}</h3>
          <p>{subtitle}</p>
        </div>
        <span className="nominee-arrow" aria-hidden="true">
          ↗
        </span>
      </div>
    </Reveal>
  );
}
