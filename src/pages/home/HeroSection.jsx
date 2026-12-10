import { useState } from 'react';
import PageLink from '../../components/PageLink';
import Picture from '../../components/Picture';
import { images } from '../../content/images';
import { heroPreviewJudges } from '../../content/judges';
import { siteInfo } from '../../content/siteInfo';
import Countdown from '../../Countdown';

const SLIDE_COUNT = 2;

export default function HeroSection({ goToPage }) {
  const [slideIndex, setSlideIndex] = useState(0);

  function showPreviousSlide() {
    setSlideIndex((slideIndex + SLIDE_COUNT - 1) % SLIDE_COUNT);
  }

  function showNextSlide() {
    setSlideIndex((slideIndex + 1) % SLIDE_COUNT);
  }

  // `inert` keeps links on the off-screen slide out of the tab order.
  function getSlideProps(index) {
    return index === slideIndex ? {} : { inert: '', 'aria-hidden': true };
  }

  return (
    <section className="hero">
      <div className="hero-track" style={{ transform: `translateX(-${slideIndex * 100}%)` }}>
        <div className="hero-slide" {...getSlideProps(0)}>
          <div className="hero-copy">
            <span className="eyebrow">
              {siteInfo.school} · {siteInfo.course}
            </span>
            <h1 className="hero-title">
              Immersive Media Grad Show <em>2027</em>
            </h1>

            <div className="hero-details">
              <div className="hero-detail">
                <span className="hero-detail-icon" aria-hidden="true">
                  ▣
                </span>
                <span className="hero-detail-text">
                  <span className="hero-detail-label">Date</span>
                  {siteInfo.date}
                </span>
              </div>
              <div className="hero-detail">
                <span className="hero-detail-icon" aria-hidden="true">
                  ⌖
                </span>
                <span className="hero-detail-text">
                  <span className="hero-detail-label">Venue</span>
                  {siteInfo.venueName} · {siteInfo.venueAddress}
                </span>
              </div>
            </div>

            <Countdown />

            <div className="hero-buttons">
              <PageLink to="event" goToPage={goToPage} className="button button-gold">
                Details
              </PageLink>
              <PageLink to="graduates" goToPage={goToPage} className="button button-outline">
                See the nominees
              </PageLink>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-visual-frame">
              <Picture src={images.heroKeyVisual} alt={siteInfo.showName} />
            </div>
            <div className="hero-badge">
              <span>Class of</span>
              <strong>’27</strong>
            </div>
          </div>
        </div>

        <div className="hero-slide" {...getSlideProps(1)}>
          <div className="hero-copy">
            <span className="eyebrow">The panel</span>
            <h1 className="hero-title">
              Meet the
              <br />
              <em>Judges</em>
            </h1>
            <p className="hero-description">Teachers of {siteInfo.course}</p>

            <div className="hero-buttons">
              <PageLink to="judges" goToPage={goToPage} className="button button-gold">
                See all
              </PageLink>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-visual-frame">
              <div className="hero-judges">
                {heroPreviewJudges.map((judge, index) => (
                  <div className="hero-judge" key={index}>
                    <Picture src={images.heroJudges[index]} alt={judge.name} />
                    <span className="hero-judge-caption">
                      {judge.name}
                      <small>{judge.specialism}</small>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-controls">
        <button className="hero-arrow" aria-label="Previous slide" onClick={showPreviousSlide}>
          ‹
        </button>
        <div className="hero-dots">
          {Array.from({ length: SLIDE_COUNT }, (_, index) => (
            <button
              key={index}
              className={`hero-dot ${index === slideIndex ? 'is-current' : ''}`}
              aria-label={`Go to slide ${index + 1}`}
              onClick={() => setSlideIndex(index)}
            />
          ))}
        </div>
        <button className="hero-arrow" aria-label="Next slide" onClick={showNextSlide}>
          ›
        </button>
      </div>
    </section>
  );
}
