import Picture from './Picture';
import Reveal from './Reveal';

// Tilt the card toward the pointer (CSS reads --tilt-x / --tilt-y).
function tilt(event) {
  const card = event.currentTarget;
  const box = card.getBoundingClientRect();
  const x = (event.clientX - box.left) / box.width - 0.5;
  const y = (event.clientY - box.top) / box.height - 0.5;
  card.style.setProperty('--tilt-x', `${(-y * 12).toFixed(2)}deg`);
  card.style.setProperty('--tilt-y', `${(x * 12).toFixed(2)}deg`);
}

function untilt(event) {
  event.currentTarget.style.removeProperty('--tilt-x');
  event.currentTarget.style.removeProperty('--tilt-y');
}

export default function JudgeCard({ name, specialism, image }) {
  return (
    <Reveal as="article" className="judge-card" onMouseMove={tilt} onMouseLeave={untilt}>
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
