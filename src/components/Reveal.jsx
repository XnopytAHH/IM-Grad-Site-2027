import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

// Wraps any element so it fades up the first time it scrolls into view.
// Use the `as` prop to choose the HTML tag (defaults to a div).
export default function Reveal({ as: Tag = 'div', className = '', children, ...otherProps }) {
  const [elementRef, isVisible] = useRevealOnScroll();
  const classes = ['reveal', isVisible ? 'is-visible' : '', className].filter(Boolean).join(' ');

  return (
    <Tag ref={elementRef} className={classes} {...otherProps}>
      {children}
    </Tag>
  );
}
