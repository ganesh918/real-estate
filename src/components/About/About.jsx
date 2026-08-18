import Button from '../common/Button';
import { STAMP_LETTERS } from '../../data/footerLinks';
import { sectionHeadings } from '../../data/sectionHeadings';
import '../common/SectionHeader.css';
import './About.css';

export default function About() {
  const heading = sectionHeadings.aboutUs;

  return (
    <section className="about">
      <div className="about__text">
        <h2 className="section-title section-title--center">
          <img
            src={heading.src}
            alt={heading.alt}
            className="section-title__image"
            width={heading.width}
            height={heading.height}
            style={{ '--heading-width': `${heading.width}px` }}
          />
        </h2>
        <p className="about__description">
          It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using &apos;Content here, content here&apos;, making it look like readable English.
        </p>
        <Button variant="secondary">Know More</Button>
      </div>

      <div className="about__video">
        <img src="/images/about-bg.png" alt="Modern interior" />
        <div className="about__play">
          <div className="about__play-ring" />
          <div className="about__play-inner">
            <span>Play</span>
          </div>
        </div>
      </div>

      <div className="about__stamp" aria-hidden="true">
        {STAMP_LETTERS.map((letter, index) => (
          <span key={index} className="stamp-letter">
            {letter === ' ' ? '\u00A0' : letter}
          </span>
        ))}
      </div>
    </section>
  );
}
