import { useState } from 'react';
import { imageUrl } from '../content/images';

// Fills its parent (which needs `position: relative`) with a photo from public/images.
// If the file doesn't exist yet it renders nothing, leaving the parent as an empty frame.
export default function Picture({ src, alt = '' }) {
  const [hasFailed, setHasFailed] = useState(false);

  if (!src || hasFailed) return null;

  return (
    <img
      className="picture"
      src={imageUrl(src)}
      alt={alt}
      loading="lazy"
      onError={() => setHasFailed(true)}
    />
  );
}
