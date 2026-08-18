import './TestimonialCard.css';

export default function TestimonialCard({ testimonial }) {
  return (
    <article className="testimonial-card">
      <img src="/icons/stars-icon.svg" alt="5 stars" className="testimonial-card__stars" />
      <p className="testimonial-card__quote">&ldquo;{testimonial.quote}&rdquo;</p>
      <div className="testimonial-card__author">
        <img src={testimonial.avatar} alt={testimonial.name} />
        <div>
          <strong>{testimonial.name}</strong>
          <span>{testimonial.role}</span>
        </div>
      </div>
    </article>
  );
}
