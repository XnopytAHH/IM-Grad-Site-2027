import { useState } from 'react';
import ImagePlaceholder from '../../components/ImagePlaceholder';
import PageLink from '../../components/PageLink';
import { heroPreviewJudges } from '../../content/judges';
import { siteInfo } from '../../content/siteInfo';
import { scrollToVisit } from '../../utils/scrollToVisit';

const SLIDE_COUNT = 2;

export default function HeroSection({ goToPage }) {
  const [slideIndex, setSlideIndex] = useState(0);
  const isShowSlide = slideIndex === 0;

  function showPreviousSlide() {
    setSlideIndex((slideIndex + SLIDE_COUNT - 1) % SLIDE_COUNT);
  }

  function showNextSlide() {
    setSlideIndex((slideIndex + 1) % SLIDE_COUNT);
  }

  return (
    <section className="hero">
      <div className="hero-copy">
        {isShowSlide ? (
          <>
            <span className="eyebrow">
              {siteInfo.school} · {siteInfo.course}
            </span>
            <h1 className="hero-title">
              IM Grad Show
              <br />
              <em>2027</em>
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

            <div className="hero-buttons">
              <a href="#visit" className="button button-gold" onClick={scrollToVisit}>
                Details <span aria-hidden="true">→</span>
              </a>
              <PageLink to="graduates" goToPage={goToPage} className="button button-outline">
                See the nominees
              </PageLink>
            </div>
          </>
        ) : (
          <>
            <span className="eyebrow">The panel</span>
            <h1 className="hero-title">
              Meet the
              <br />
              <em>Judges</em>
            </h1>
            <p className="hero-description">Teachers of {siteInfo.course}</p>

            <div className="hero-buttons">
              <PageLink to="judges" goToPage={goToPage} className="button button-gold">
                See all <span aria-hidden="true">→</span>
              </PageLink>
            </div>
          </>
        )}
      </div>

      <div className="hero-visual">
        <div className="hero-visual-frame">
          {isShowSlide ? (
            <ImagePlaceholder label="Show key visual · 920 × 1080" />
          ) : (
            <div className="hero-judges">
              {heroPreviewJudges.map((judge, index) => (
                <div className="hero-judge" key={index}>
                  <span className="hero-judge-icon" aria-hidden="true">
                    ♙
                  </span>
                  <span className="hero-judge-caption">
                    {judge.name}
                    <small>{judge.specialism}</small>
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {isShowSlide && (
          <div className="hero-badge">
            <span>Class of</span>
            <strong>’27</strong>
          </div>
        )}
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
