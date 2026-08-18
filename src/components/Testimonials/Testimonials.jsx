import SectionHeader from '../common/SectionHeader';
import TestimonialCard from './TestimonialCard';
import { testimonials } from '../../data/testimonials';
import { sectionHeadings } from '../../data/sectionHeadings';
import './Testimonials.css';

export default function Testimonials() {
  return (
    <section className="testimonials">
      <div className="testimonials__inner">
        <SectionHeader
          heading={sectionHeadings.ourTestimonials}
          navIcon="/icons/nav-arrows-testimonial.svg"
        />
        <div className="testimonials__grid">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
}
