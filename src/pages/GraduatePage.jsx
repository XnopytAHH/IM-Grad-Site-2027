import MediaCarousel from '../components/MediaCarousel';
import PageLink from '../components/PageLink';
import Picture from '../components/Picture';
import Reveal from '../components/Reveal';
import { nominees } from '../content/nominees';

const padNumber = (number) => String(number).padStart(2, '0');

// Shows one graduate, chosen by the id in the address (e.g. `#graduate/IM01-03`).
export default function GraduatePage({ goToPage, param }) {
  const nominee = nominees.find((candidate) => candidate.id === param);

  if (!nominee) {
    return (
      <main>
        <section className="graduate-missing section-wrap">
          <span className="eyebrow">Class of 2027</span>
          <h1>
            Graduate <em>not found</em>
          </h1>
          <PageLink to="graduates" goToPage={goToPage} className="button button-gold">
            Back to all graduates
          </PageLink>
        </section>
      </main>
    );
  }

  const links = [
    { label: 'LinkedIn', url: nominee.linkedin },
    { label: 'GitHub', url: nominee.github },
    { label: 'Portfolio', url: nominee.portfolio },
  ].filter((link) => link.url);

  return (
    <main>
      <section className="graduate">
        <div className="section-wrap">
          <PageLink to="graduates" goToPage={goToPage} className="graduate-back">
            All graduates
          </PageLink>

          <div className="graduate-profile">
            <Reveal className="graduate-portrait">
              <Picture src={nominee.image} alt={nominee.name} />
            </Reveal>

            <Reveal className="graduate-info">
              <span className="eyebrow">
                {nominee.classGroup || 'Class of 2027'}
              </span>
              <h1>{nominee.name}</h1>
              <p>{nominee.bio}</p>
              {nominee.skills.length > 0 && (
                <p className="graduate-skills">{nominee.skills.join(' · ')}</p>
              )}
              {links.length > 0 && (
                <div className="graduate-links">
                  {links.map((link, index) => (
                    <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`button ${index === 0 ? 'button-gold' : 'button-outline'}`}
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </Reveal>
          </div>

          {nominee.projects.map((project, index) => (
            <Reveal as="article" className="graduate-project" key={`${nominee.id}-${index}`}>
              <MediaCarousel items={project.media} label={project.title} />
              <div className="graduate-project-text">
                <div>
                  <span className="eyebrow">Project {padNumber(index + 1)}</span>
                  <h2>{project.title}</h2>
                </div>
                <p>{project.description}</p>
                {project.collaborators.length > 0 && (
                  <p className="graduate-collaborators">
                    With {project.collaborators.join(', ')}
                  </p>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
