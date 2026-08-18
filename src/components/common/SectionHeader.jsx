import './SectionHeader.css';

export default function SectionHeader({
  heading,
  navIcon,
  showNav = true,
}) {
  return (
    <div className="section-header">
      <h2 className="section-title">
        <img
          src={heading.src}
          alt={heading.alt}
          className="section-title__image"
          width={heading.width}
          height={heading.height}
          style={{ '--heading-width': `${heading.width}px` }}
        />
      </h2>
      {showNav && navIcon && (
        <img src={navIcon} alt="Navigation" className="section-header__nav" />
      )}
    </div>
  );
}
