import { useEffect, useRef, useState } from 'react';
import Picture from './Picture';
import { imageUrl } from '../content/images';

function Video({ src, poster, label }) {
  const [hasFailed, setHasFailed] = useState(false);
  if (!src || hasFailed) return null;

  return (
    <video
      className="media-video"
      src={imageUrl(src)}
      poster={poster ? imageUrl(poster) : undefined}
      controls
      playsInline
      preload="metadata"
      aria-label={label}
      onError={() => setHasFailed(true)}
    />
  );
}

function youtubeEmbedUrl(url) {
  const match = String(url).match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/,
  );
  return match ? `https://www.youtube.com/embed/${match[1]}` : null;
}

function YouTube({ src, label }) {
  const embedUrl = youtubeEmbedUrl(src);
  if (!embedUrl) return null;

  return (
    <iframe
      className="media-video"
      src={embedUrl}
      title={label}
      allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
      allowFullScreen
      loading="lazy"
    />
  );
}

// Shows a project's photos and videos in one frame. With more than one item it becomes a
// sliding carousel with arrows and dots. Each item is `{ type: 'image' | 'video', src, poster? }`.
export default function MediaCarousel({ items, label }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const frameRef = useRef(null);
  const slides = items.length ? items : [{ type: 'image', src: '' }];
  const count = slides.length;

  // Stop any playing video when another slide is brought in.
  useEffect(() => {
    frameRef.current?.querySelectorAll('video').forEach((video) => video.pause());
  }, [currentIndex]);

  function showSlide(index) {
    setCurrentIndex((index + count) % count);
  }

  return (
    <div className="media-carousel">
      <div className="media-frame" ref={frameRef}>
        <div className="media-track" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
          {slides.map((item, index) => (
            <div
              key={index}
              className="media-slide"
              aria-hidden={index !== currentIndex}
              {...(index === currentIndex ? {} : { inert: '' })}
            >
              {item.type === 'youtube' ? (
                <YouTube src={item.src} label={`${label}, video ${index + 1}`} />
              ) : item.type === 'video' ? (
                <Video src={item.src} poster={item.poster} label={`${label}, video ${index + 1}`} />
              ) : (
                <Picture src={item.src} alt={`${label}, image ${index + 1}`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {count > 1 && (
        <div className="media-controls">
          <button
            className="carousel-arrow"
            aria-label="Previous"
            onClick={() => showSlide(currentIndex - 1)}
          >
            ‹
          </button>
          <div className="carousel-dots">
            {slides.map((item, index) => (
              <button
                key={index}
                className={index === currentIndex ? 'is-current' : ''}
                aria-label={`Show ${item.type === 'image' ? 'image' : 'video'} ${index + 1} of ${count}`}
                onClick={() => showSlide(index)}
              />
            ))}
          </div>
          <button
            className="carousel-arrow"
            aria-label="Next"
            onClick={() => showSlide(currentIndex + 1)}
          >
            ›
          </button>
        </div>
      )}
    </div>
  );
}
