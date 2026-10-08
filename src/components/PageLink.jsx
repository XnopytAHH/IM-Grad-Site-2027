// A link to one of the site's pages that swaps the page without a full reload.
export default function PageLink({ to, goToPage, className, children }) {
  function handleClick(event) {
    event.preventDefault();
    goToPage(to);
  }

  return (
    <a href={`#${to}`} className={className} onClick={handleClick}>
      {children}
    </a>
  );
}
