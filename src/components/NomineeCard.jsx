import Picture from './Picture';
import Reveal from './Reveal';

// A framed card with a photo slot, used for graduates and featured projects.
// `eyebrow`, `subtitle` and `classGroup` (shown as a coloured badge) are all optional.
export default function NomineeCard({
  eyebrow,
  title,
  subtitle,
  classGroup,
  image,
  isFeatured = false,
}) {
  return (
    <Reveal as="article" className={`nominee-card ${isFeatured ? 'is-featured' : ''}`}>
      <div className="nominee-portrait">
        <Picture src={image} alt={title} />
      </div>

      <div className="nominee-caption">
        <div>
          {eyebrow && <span className="nominee-eyebrow">{eyebrow}</span>}
          <h3>{title}</h3>
          {subtitle && <p>{subtitle}</p>}
          {classGroup && (
            <span className="class-badge" data-class={classGroup}>
              {classGroup}
            </span>
          )}
        </div>
      </div>
    </Reveal>
  );
}
