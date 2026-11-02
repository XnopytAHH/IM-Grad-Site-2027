import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import PageLink from './PageLink';
import Picture from './Picture';
import { findNomineeByName } from '../content/nominees';
import { useAutoScroll } from '../hooks/useAutoScroll';

const pauseYouTube = (iframe) =>
  iframe.contentWindow?.postMessage(
    JSON.stringify({ event: 'command', func: 'pauseVideo', args: [] }),
    '*',
  );

function Arrow({ direction, isHidden, onClick }) {
  return (
    <button
      className={`project-arrow project-arrow-${direction} ${isHidden ? 'is-hidden' : ''}`}
      aria-label={direction === 'prev' ? 'Previous slide' : 'Next slide'}
      onClick={onClick}
      tabIndex={isHidden ? -1 : 0}
      aria-hidden={isHidden}
    >
      <svg viewBox="0 0 12 14" aria-hidden="true">
        <path d="M11 7 1 13V1z" fill="currentColor" />
      </svg>
    </button>
  );
}

// The dots under the card. A gold pill sits behind the current dot and stretches over to
// the next one: its leading edge moves first and the trailing edge catches up.
function Dots({ slides, current, direction, onSelect }) {
  return (
    <div
      className={`project-dots ${direction > 0 ? 'is-forward' : 'is-backward'}`}
      style={{ '--current': current, '--count': slides.length }}
    >
      {slides.map((slide, index) => (
        <button
          key={index}
          className={index === current ? 'is-current' : ''}
          aria-label={`Show ${slide.label}`}
          aria-current={index === current}
          onClick={() => onSelect(index)}
        />
      ))}
      <span className="project-dots-pill" aria-hidden="true" />
    </div>
  );
}

function Collaborators({ names, goToPage }) {
  if (names.length === 0) return null;

  return (
    <div className="project-collaborators">
      <h4>Collaborators</h4>
      <ul>
        {names.map((name) => {
          const graduate = findNomineeByName(name);
          return (
            <li key={name}>
              {graduate ? (
                <PageLink
                  to={`graduate/${graduate.id}`}
                  goToPage={goToPage}
                  className="collaborator-chip is-link"
                  data-class={graduate.classGroup || undefined}
                >
                  {name}
                </PageLink>
              ) : (
                <span className="collaborator-chip">{name}</span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

// One project as a sliding card: the first slide shows the poster, description and
// collaborators; the rest show the trailer and photos. The title is a single element that
// glides between its spot beside the poster and the top centre of the media slides.
export default function ProjectCard({ project, goToPage }) {
  const slides = [
    { kind: 'details', label: 'project details' },
    ...(project.video ? [{ kind: 'video', src: project.video, label: 'trailer' }] : []),
    ...project.photos.map((src, index) => ({ kind: 'photo', src, label: `photo ${index + 1}` })),
  ];
  const count = slides.length;

  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [titleBox, setTitleBox] = useState(null);
  const [isTitlePlaced, setIsTitlePlaced] = useState(false);

  const cardRef = useRef(null);
  const stageRef = useRef(null);
  const detailsSlotRef = useRef(null);
  const mediaSlotRef = useRef(null);
  const swipeStartRef = useRef(null);

  const showsDetails = current === 0;
  // Long descriptions scroll themselves while the details slide is showing.
  const descriptionRef = useAutoScroll(showsDetails);

  function showSlide(index) {
    const next = Math.max(0, Math.min(count - 1, index));
    if (next === current) return;
    setDirection(next > current ? 1 : -1);
    setCurrent(next);
  }

  // Move the floating title onto the invisible placeholder for the current layout. The
  // placeholder's offset inside its slide is used, so the slide's own sliding is ignored.
  useLayoutEffect(() => {
    const card = cardRef.current;
    const stage = stageRef.current;

    function placeTitle() {
      const slot = (showsDetails ? detailsSlotRef : mediaSlotRef).current;
      if (!slot) return;
      const [text, slide, stageBox, cardBox] = [
        slot.firstElementChild,
        slot.closest('.project-slide'),
        stage,
        card,
      ].map((element) => element.getBoundingClientRect());

      setTitleBox({
        x: text.left - slide.left + stageBox.left - cardBox.left,
        y: text.top - slide.top + stageBox.top - cardBox.top,
        width: Math.ceil(text.width) + 1,
      });
    }

    placeTitle();
    const observer = new ResizeObserver(placeTitle);
    [card, detailsSlotRef.current, mediaSlotRef.current]
      .filter(Boolean)
      .forEach((element) => observer.observe(element));
    document.fonts?.ready.then(placeTitle);
    return () => observer.disconnect();
  }, [showsDetails]);

  // The first placement happens without animation; after that the title glides.
  useEffect(() => {
    if (!titleBox || isTitlePlaced) return;
    const frame = requestAnimationFrame(() => setIsTitlePlaced(true));
    return () => cancelAnimationFrame(frame);
  }, [titleBox, isTitlePlaced]);

  // Stop the trailer when another slide is brought in.
  useEffect(() => {
    stageRef.current.querySelectorAll('iframe').forEach(pauseYouTube);
  }, [current]);

  function handleKeyDown(event) {
    if (event.key === 'ArrowRight') showSlide(current + 1);
    else if (event.key === 'ArrowLeft') showSlide(current - 1);
    else return;
    event.preventDefault();
  }

  function handlePointerDown(event) {
    if (event.pointerType !== 'mouse') {
      swipeStartRef.current = { x: event.clientX, y: event.clientY };
    }
  }

  function handlePointerUp(event) {
    const start = swipeStartRef.current;
    swipeStartRef.current = null;
    if (!start) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) showSlide(current + (dx < 0 ? 1 : -1));
  }

  // Invisible copies of the title that reserve its space and mark where it should sit.
  const titleSlot = (ref, extraClass) => (
    <div className={`project-title project-title-slot ${extraClass}`} ref={ref} aria-hidden="true">
      <span>{project.title}</span>
    </div>
  );

  let hasMediaSlot = false;

  return (
    <article
      className={`project-card ${showsDetails ? 'shows-details' : 'shows-media'}`}
      ref={cardRef}
      aria-roledescription="carousel"
      aria-label={project.title}
      onKeyDown={handleKeyDown}
    >
      <h3
        className={`project-title project-title-floating ${isTitlePlaced ? 'is-placed' : ''}`}
        style={
          titleBox
            ? {
                width: titleBox.width,
                transform: `translate(${titleBox.x}px, ${titleBox.y}px)`,
              }
            : { visibility: 'hidden' }
        }
      >
        {project.title}
      </h3>

      <div
        className="project-stage"
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => (swipeStartRef.current = null)}
      >
        {slides.map((slide, index) => {
          const isCurrent = index === current;
          const slideProps = {
            style: { '--offset': index - current },
            'aria-hidden': !isCurrent,
            ...(isCurrent ? {} : { inert: '' }),
          };

          if (slide.kind === 'details') {
            return (
              <div
                key={index}
                {...slideProps}
                className={`project-slide project-slide-details ${project.poster ? '' : 'has-no-poster'}`}
              >
                {project.poster && (
                  <div className="project-poster">
                    <Picture src={project.poster} alt={`${project.title} poster`} />
                  </div>
                )}
                <div className="project-details">
                  {titleSlot(detailsSlotRef, 'is-left')}
                  {project.description && (
                    <p className="project-description" ref={descriptionRef}>
                      {project.description}
                    </p>
                  )}
                  <Collaborators names={project.collaborators} goToPage={goToPage} />
                </div>
              </div>
            );
          }

          const isFirstMediaSlide = !hasMediaSlot;
          hasMediaSlot = true;

          return (
            <div key={index} {...slideProps} className="project-slide project-slide-media">
              {titleSlot(isFirstMediaSlide ? mediaSlotRef : null, 'is-centered')}
              <div className="project-media">
                {slide.kind === 'video' ? (
                  <iframe
                    src={slide.src}
                    title={`${project.title} trailer`}
                    allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                    allowFullScreen
                    loading="lazy"
                  />
                ) : (
                  <Picture src={slide.src} alt={`${project.title}, ${slide.label}`} />
                )}
              </div>
            </div>
          );
        })}
      </div>

      {count > 1 && (
        <>
          <Arrow direction="prev" isHidden={current === 0} onClick={() => showSlide(current - 1)} />
          <Arrow
            direction="next"
            isHidden={current === count - 1}
            onClick={() => showSlide(current + 1)}
          />
          <Dots slides={slides} current={current} direction={direction} onSelect={showSlide} />
        </>
      )}
    </article>
  );
}
