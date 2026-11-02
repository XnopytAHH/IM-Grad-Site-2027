import PageLink from '../components/PageLink';
import Picture from '../components/Picture';
import ProjectCard from '../components/ProjectCard';
import Reveal from '../components/Reveal';
import { nominees } from '../content/nominees';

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
          <div className="graduate-profile">
            <Reveal className="graduate-portrait">
              <Picture src={nominee.image} alt={nominee.name} />
            </Reveal>

            <Reveal className="graduate-info">
              {nominee.classGroup && (
                <span className="class-badge" data-class={nominee.classGroup}>
                  {nominee.classGroup}
                </span>
              )}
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

          {nominee.projects.length > 0 && (
            <section className="graduate-projects">
              <Reveal as="h2" className="graduate-projects-heading">
                Projects
              </Reveal>
              {nominee.projects.map((project, index) => (
                <Reveal className="graduate-project" key={`${nominee.id}-${index}`}>
                  <ProjectCard project={project} goToPage={goToPage} />
                </Reveal>
              ))}
            </section>
          )}
        </div>
      </section>
    </main>
  );
}
