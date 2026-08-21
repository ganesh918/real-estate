import AnimatedGrid from '../common/AnimatedGrid';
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
        <AnimatedGrid className="testimonials__grid" animation="alternate">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </AnimatedGrid>
      </div>
    </section>
  );
}
