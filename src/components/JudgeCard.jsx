import Reveal from './Reveal';

export default function JudgeCard({ name, specialism }) {
  return (
    <Reveal as="article" className="judge-card">
      <div className="judge-portrait">
        <span className="silhouette" aria-hidden="true" />
        <span className="image-label">Portrait · 4:5</span>
      </div>

      <div className="judge-info">
        <h3>{name}</h3>
        <p>{specialism}</p>
      </div>
    </Reveal>
  );
}
