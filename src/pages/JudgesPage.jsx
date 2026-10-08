import JudgeCard from '../components/JudgeCard';
import PageIntro from '../components/PageIntro';
import Reveal from '../components/Reveal';
import { judgePanels } from '../content/judges';

export default function JudgesPage() {
  return (
    <main>
      <section className="judges-hero">
        <PageIntro
          eyebrow="The panel"
          title={
            <>
              The <s>Lecturers</s> <em>Judges</em>
            </>
          }
          description="The Immersive Media lecturers judging this year’s nominees."
        />
      </section>

      <section className="judges-panels">
        {judgePanels.map((panel) => (
          <Reveal key={panel.id} className="judge-panel section-wrap">
            <h2>
              <span className="judge-panel-number">{panel.number}</span> {panel.title}{' '}
              <em>Judges</em>
            </h2>
            <div className="judge-grid">
              {panel.judges.map((judge, index) => (
                <JudgeCard
                  key={`${panel.id}-${index}`}
                  name={judge.name}
                  specialism={judge.specialism}
                />
              ))}
            </div>
          </Reveal>
        ))}
      </section>
    </main>
  );
}
