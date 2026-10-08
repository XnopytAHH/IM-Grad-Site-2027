import { useState } from 'react';
import ImagePlaceholder from '../components/ImagePlaceholder';
import NomineeCard from '../components/NomineeCard';
import PageIntro from '../components/PageIntro';
import Reveal from '../components/Reveal';
import { classGroups, nominees } from '../content/nominees';

export default function GraduatesPage() {
  const [selectedClass, setSelectedClass] = useState(classGroups[0]);
  const nomineesInClass = nominees.filter((nominee) => nominee.classGroup === selectedClass);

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
          <ImagePlaceholder label="Group photo · 16:7" />
        </Reveal>
        <div className="class-photo-caption">
          <span>The Class of 2027</span>
          <span>{classGroups.join(' · ')}</span>
        </div>
      </section>

      <section className="graduates-list">
        <div className="section-wrap">
          <div className="class-tabs" role="tablist" aria-label="Class">
            {classGroups.map((classGroup) => (
              <button
                key={classGroup}
                role="tab"
                aria-selected={classGroup === selectedClass}
                className={`class-tab ${classGroup === selectedClass ? 'is-selected' : ''}`}
                onClick={() => setSelectedClass(classGroup)}
              >
                {classGroup}
              </button>
            ))}
          </div>

          <div className="nominee-grid" role="tabpanel" aria-label={`${selectedClass} nominees`}>
            {nomineesInClass.map((nominee, index) => (
              <NomineeCard
                key={`${nominee.classGroup}-${index}`}
                eyebrow={`${nominee.classGroup} — ${String(index + 1).padStart(2, '0')}`}
                title={nominee.name}
                subtitle={nominee.project}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
