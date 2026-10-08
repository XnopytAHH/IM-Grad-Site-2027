import Picture from './Picture';
import Reveal from './Reveal';

export default function JudgeCard({ name, specialism, image }) {
  return (
    <Reveal as="article" className="judge-card">
      <div className="judge-portrait">
        <Picture src={image} alt={name} />
      </div>

      <div className="judge-info">
        <h3>{name}</h3>
        <p>{specialism}</p>
      </div>
    </Reveal>
  );
}
