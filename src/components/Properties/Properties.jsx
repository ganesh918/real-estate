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
      <div className="properties__grid">
        {properties.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    </section>
  );
}
