// Smoothly scrolls to the "Visit" details in the footer (used by every
// "Location" / "Details" / "Save the date" link).
export function scrollToVisit(event) {
  event.preventDefault();
  document.getElementById('visit')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
}
