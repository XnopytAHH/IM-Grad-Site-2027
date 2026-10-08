import Picture from './Picture';
import Reveal from './Reveal';

// A framed card with a photo slot, used for graduates and featured projects.
export default function NomineeCard({ eyebrow, title, subtitle, image, isFeatured = false }) {
  return (
    <Reveal as="article" className={`nominee-card ${isFeatured ? 'is-featured' : ''}`}>
      <div className="nominee-portrait">
        <Picture src={image} alt={title} />
      </div>

      <div className="nominee-caption">
        <div>
          <span className="nominee-eyebrow">{eyebrow}</span>
          <h3>{title}</h3>
          <p>{subtitle}</p>
        </div>
      </div>
    </Reveal>
  );
}
