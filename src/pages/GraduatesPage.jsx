import { useLayoutEffect, useRef, useState } from 'react';
import NomineeCard from '../components/NomineeCard';
import PageIntro from '../components/PageIntro';
import PageLink from '../components/PageLink';
import Picture from '../components/Picture';
import Reveal from '../components/Reveal';
import { images } from '../content/images';
import { classGroups, nominees } from '../content/nominees';

const ALL = 'All';
// "Other" only gets a tab once someone has picked it.
const hasOther = nominees.some((nominee) => nominee.classGroup === 'Other');
const filters = [ALL, ...classGroups, ...(hasOther ? ['Other'] : [])];
const LEAVE_DURATION_MS = 250;

export default function GraduatesPage({ goToPage }) {
  // `selectedFilter` is the highlighted tab; `shownFilter` is what the grid currently shows.
  // They differ briefly so cards that don't match can fade out before the rest slide into place.
  const [selectedFilter, setSelectedFilter] = useState(ALL);
  const [shownFilter, setShownFilter] = useState(ALL);
  const [leavingIds, setLeavingIds] = useState([]);

  const itemElements = useRef(new Map());
  const previousRects = useRef(null);
  const leaveTimer = useRef(null);

  const matchesFilter = (nominee, filter) => filter === ALL || nominee.classGroup === filter;
  const visibleNominees = nominees.filter((nominee) => matchesFilter(nominee, shownFilter));

  function selectFilter(filter) {
    if (filter === selectedFilter) return;
    setSelectedFilter(filter);
    clearTimeout(leaveTimer.current);

    const leaving = visibleNominees
      .filter((nominee) => !matchesFilter(nominee, filter))
      .map((nominee) => nominee.id);
    setLeavingIds(leaving);

    leaveTimer.current = setTimeout(
      () => {
        // Remember where every card is now so the survivors can glide from there.
        previousRects.current = new Map(
          [...itemElements.current].map(([id, element]) => [id, element.getBoundingClientRect()]),
        );
        setLeavingIds([]);
        setShownFilter(filter);
      },
      leaving.length ? LEAVE_DURATION_MS : 0,
    );
  }

  // FLIP: cards that stay slide from their old position to their new one,
  // and newly shown cards pop in.
  useLayoutEffect(() => {
    const before = previousRects.current;
    if (!before) return;
    previousRects.current = null;

    const animated = [];
    itemElements.current.forEach((element, id) => {
      const first = before.get(id);
      if (first) {
        const last = element.getBoundingClientRect();
        const dx = first.left - last.left;
        const dy = first.top - last.top;
        if (!dx && !dy) return;
        element.style.transition = 'none';
        element.style.transform = `translate(${dx}px, ${dy}px)`;
      } else {
        element.style.transition = 'none';
        element.style.opacity = '0';
        element.style.transform = 'scale(0.9)';
      }
      animated.push(element);
    });

    if (!animated.length) return;
    animated[0].getBoundingClientRect(); // force a reflow so the starting positions apply
    animated.forEach((element) => {
      element.style.transition = '';
      element.style.transform = '';
      element.style.opacity = '';
    });
  }, [shownFilter]);

  return (
    <main>
      <section className="graduates-hero">
        <PageIntro
          eyebrow="Class of 2027"
          title={
            <>
              The <s>Students</s> <em>Nominees</em>
            </>
          }
          description="Meet the graduating class of the Diploma in Immersive Media."
        />

        <Reveal className="class-photo">
          <Picture src={images.classPhoto} alt="The Class of 2027" />
        </Reveal>
        <div className="class-photo-caption">
          <span>The Class of 2027</span>
          <span>{classGroups.join(' · ')}</span>
        </div>
      </section>

      <section className="graduates-list">
        <div className="section-wrap">
          <div className="class-tabs" role="tablist" aria-label="Class">
            {filters.map((filter) => (
              <button
                key={filter}
                data-class={filter === ALL ? undefined : filter}
                role="tab"
                aria-selected={filter === selectedFilter}
                className={`class-tab ${filter === selectedFilter ? 'is-selected' : ''}`}
                onClick={() => selectFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="nominee-grid" role="tabpanel" aria-label={`${selectedFilter} nominees`}>
            {visibleNominees.map((nominee) => (
              <div
                key={nominee.id}
                ref={(element) => {
                  if (element) itemElements.current.set(nominee.id, element);
                  else itemElements.current.delete(nominee.id);
                }}
                className={`nominee-grid-item ${leavingIds.includes(nominee.id) ? 'is-leaving' : ''}`}
              >
                <PageLink
                  to={`graduate/${nominee.id}`}
                  goToPage={goToPage}
                  className="nominee-link"
                >
                  <NomineeCard
                    title={nominee.name}
                    classGroup={nominee.classGroup}
                    image={nominee.image}
                  />
                </PageLink>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
