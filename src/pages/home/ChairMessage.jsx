import Picture from '../../components/Picture';
import Reveal from '../../components/Reveal';
import { chairMessage } from '../../content/chairMessage';
import { images } from '../../content/images';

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
          <p>
            <strong>{chairMessage.greeting}</strong>
            <br />
            {chairMessage.message}
          </p>
          <footer>
            <span className="chair-author-name">— {chairMessage.authorName}</span>
            <span className="chair-author-role">
              <s>{chairMessage.authorOldRole}</s> {chairMessage.authorRole}
            </span>
          </footer>
        </blockquote>
      </div>

      <figure className="chair-portrait">
        <div className="chair-portrait-frame">
          <Picture src={images.chairPortrait} alt={chairMessage.authorName} />
        </div>
      </figure>
    </Reveal>
  );
}
