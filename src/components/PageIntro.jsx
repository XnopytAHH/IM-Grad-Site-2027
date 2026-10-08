import Reveal from './Reveal';

// The centred eyebrow, big title and one-line description at the top of a page.
export default function PageIntro({ eyebrow, title, description }) {
  return (
    <Reveal className="page-intro">
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      <p>{description}</p>
    </Reveal>
  );
}
