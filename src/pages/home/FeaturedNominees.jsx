import { useState } from 'react';
import NomineeCard from '../../components/NomineeCard';
import PageLink from '../../components/PageLink';
import Reveal from '../../components/Reveal';
import { featuredProjects } from '../../content/featuredProjects';

function padNumber(number) {
  return String(number).padStart(2, '0');
}

export default function FeaturedNominees({ goToPage }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const projectCount = featuredProjects.length;

  // Position of a project relative to the current one, wrapped to the shortest way round
  // and capped at +/-2 so cards further away wait just off-stage.
  function getOffset(index) {
    let offset = (((index - currentIndex) % projectCount) + projectCount) % projectCount;
    if (offset > projectCount / 2) offset -= projectCount;
    return Math.max(-2, Math.min(2, offset));
  }

  function showPrevious() {
    setCurrentIndex((currentIndex + projectCount - 1) % projectCount);
  }

  function showNext() {
    setCurrentIndex((currentIndex + 1) % projectCount);
  }

  return (
    <Reveal as="section" className="featured-nominees">
      <div className="section-wrap">
        <div className="featured-heading">
          <span className="eyebrow">Featured work</span>
          <h2>
            The <em>Nominees</em>
          </h2>
        </div>

        <div className="featured-stage">
          {featuredProjects.map((project, index) => {
            const offset = getOffset(index);
            return (
              <div
                key={project.id}
                className="featured-slot"
                data-offset={offset}
                aria-hidden={Math.abs(offset) > 1}
              >
                <NomineeCard
                  isFeatured={offset === 0}
                  eyebrow={`${padNumber(index + 1)} · ${project.category}`}
                  title={project.title}
                  subtitle={`${project.studentName} · ${project.classGroup}`}
                  imageLabel="Featured project · 4:5"
                />
              </div>
            );
          })}
        </div>

        <div className="featured-controls">
          <button className="carousel-arrow" aria-label="Previous project" onClick={showPrevious}>
            ←
          </button>
          <div className="carousel-dots">
            {featuredProjects.map((project, index) => (
              <button
                key={project.id}
                className={index === currentIndex ? 'is-current' : ''}
                aria-label={`Show featured project ${padNumber(index + 1)}`}
                onClick={() => setCurrentIndex(index)}
              />
            ))}
          </div>
          <button className="carousel-arrow" aria-label="Next project" onClick={showNext}>
            →
          </button>
        </div>

        <div className="featured-footer">
          <span>
            {padNumber(currentIndex + 1)} / {padNumber(projectCount)}
          </span>
          <PageLink to="graduates" goToPage={goToPage} className="featured-link">
            View all nominees <span aria-hidden="true">↗</span>
          </PageLink>
        </div>
      </div>
    </Reveal>
  );
}
