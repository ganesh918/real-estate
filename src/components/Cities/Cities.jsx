import AnimatedGrid from '../common/AnimatedGrid';
import SectionHeader from '../common/SectionHeader';
import CityCard from './CityCard';
import { cities } from '../../data/cities';
import { sectionHeadings } from '../../data/sectionHeadings';
import './Cities.css';

export default function Cities() {
  return (
    <section className="cities">
      <SectionHeader
        heading={sectionHeadings.cities}
        navIcon="/icons/nav-arrows-cities.svg"
      />
      <AnimatedGrid className="cities__grid" animation="fade-up">
        {cities.map((city) => (
          <CityCard key={city.id} city={city} />
        ))}
      </AnimatedGrid>
    </section>
  );
}
