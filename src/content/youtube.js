// Turns any YouTube link (watch, youtu.be, shorts, live, embed) into an embeddable address.
// Returns null for anything that isn't a YouTube video, such as "nil" or an empty form answer.
export function youtubeEmbedUrl(url) {
  const match = String(url ?? '').match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/,
  );
  // `enablejsapi` lets the project card pause the video when another slide is shown.
  return match ? `https://www.youtube.com/embed/${match[1]}?enablejsapi=1&rel=0` : null;
}
