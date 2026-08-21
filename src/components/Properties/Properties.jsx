import AnimatedGrid from '../common/AnimatedGrid';
import SectionHeader from '../common/SectionHeader';
import PropertyCard from './PropertyCard';
import { properties } from '../../data/properties';
import { sectionHeadings } from '../../data/sectionHeadings';
import './Properties.css';

export default function Properties() {
  return (
    <section className="properties">
      <SectionHeader
        heading={sectionHeadings.latestProperty}
        navIcon="/icons/nav-arrows-property.svg"
      />
      <AnimatedGrid className="properties__grid" animation="scale">
        {properties.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </AnimatedGrid>
    </section>
  );
}
