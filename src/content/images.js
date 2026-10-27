// Where the site's photos live. Every file is looked up inside `public/images/`
// (see the README in that folder for the full list of file names and sizes).

export const images = {
  heroKeyVisual: 'hero/key-visual.jpg', // Home page, first hero slide
  heroJudges: ['hero/judge-1.jpg', 'hero/judge-2.jpg', 'hero/judge-3.jpg'], // Home page, second hero slide
  chairPortrait: 'chair-portrait.jpg', // Home page, "Message to the graduates"
  classPhoto: 'class-photo.jpg', // Graduates page, wide group photo
  eventVenue: 'event/venue.jpg', // Event page, photo of the venue
  eventMap: 'event/map.jpg', // Event page, map to the venue
};

// Images bundled from `src/graduates/` already have their final address.
const bundledUrls = new Set();
export const registerBundledUrl = (url) => {
  bundledUrls.add(url);
  return url;
};

export function imageUrl(path) {
  if (bundledUrls.has(path) || /^(https?:)?\/\//.test(path)) return path;
  return `${import.meta.env.BASE_URL}images/${path}`;
}
