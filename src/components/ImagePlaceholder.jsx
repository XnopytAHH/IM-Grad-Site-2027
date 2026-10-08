// A centred icon and caption that stands in for a real photo.
// The parent element needs `position: relative`.
export default function ImagePlaceholder({ label }) {
  return (
    <div className="image-placeholder">
      <span className="image-placeholder-icon" aria-hidden="true">
        ▧
      </span>
      <small>{label}</small>
    </div>
  );
}
