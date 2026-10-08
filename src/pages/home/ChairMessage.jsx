import Reveal from '../../components/Reveal';
import { chairMessage } from '../../content/chairMessage';

export default function ChairMessage() {
  return (
    <Reveal as="section" className="chair-message section-wrap">
      <div className="chair-message-text">
        <span className="eyebrow">{chairMessage.eyebrow}</span>
        <h2>
          Message to the
          <br />
          <em>graduates</em>
        </h2>

        <blockquote className="chair-quote">
          <p>{chairMessage.message}</p>
          <footer>
            <span className="chair-author-name">— {chairMessage.authorName}</span>
            <span className="chair-author-role">{chairMessage.authorRole}</span>
          </footer>
        </blockquote>
      </div>

      <figure className="chair-portrait">
        <div className="chair-portrait-frame">
          <span className="silhouette" aria-hidden="true" />
          <span className="image-label">{chairMessage.portraitLabel}</span>
        </div>
        <figcaption>
          <span className="chair-portrait-role">{chairMessage.portraitCaptionRole}</span>
          <span className="chair-portrait-name">{chairMessage.authorName}</span>
        </figcaption>
      </figure>
    </Reveal>
  );
}
