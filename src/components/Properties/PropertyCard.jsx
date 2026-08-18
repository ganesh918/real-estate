import './PropertyCard.css';

export default function PropertyCard({ property }) {
  return (
    <article className="property-card">
      <div className="property-card__image">
        <img src={property.image} alt={property.title} />
      </div>
      <div className="property-card__body">
        <div className="property-card__header">
          <h3>{property.title}</h3>
          <p className="property-card__price">{property.price}</p>
        </div>
        <p className="property-card__desc">
          It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.
        </p>
        <div className="property-card__meta">
          <span>
            <img src="/icons/bed-icon.svg" alt="" width="24" height="24" />
            {property.beds}
          </span>
          <span>
            <img src="/icons/bath-icon.svg" alt="" width="24" height="24" />
            {property.baths}
          </span>
          <span>
            <img src="/icons/area-icon.svg" alt="" width="24" height="24" />
            {property.area}
          </span>
        </div>
        <div className="property-card__divider" />
        <div className="property-card__footer">
          <img src={property.avatar} alt={property.agent} className="property-card__avatar" />
          <span className="property-card__agent">{property.agent}</span>
          <div className="property-card__actions">
            <button type="button" aria-label="Share">
              <img src="/icons/share-icon.svg" alt="" width="20" height="20" />
            </button>
            <button type="button" aria-label="Favorite">
              <img src="/icons/heart-icon.svg" alt="" width="20" height="20" />
            </button>
            <button type="button" aria-label="Add">
              <img src="/icons/add-icon.svg" alt="" width="20" height="20" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
