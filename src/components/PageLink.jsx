// A link to one of the site's pages that swaps the page without a full reload.
// Any other props (e.g. `data-class`) are passed on to the link.
export default function PageLink({ to, goToPage, className, children, ...otherProps }) {
  function handleClick(event) {
    event.preventDefault();
    goToPage(to);
  }

  return (
    <a href={`#${to}`} className={className} onClick={handleClick} {...otherProps}>
      {children}
    </a>
  );
}
