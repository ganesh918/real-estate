import './CityCard.css';

export default function CityCard({ city }) {
  return (
    <article className="city-card">
      <div className="city-card__image">
        <img src={city.image} alt={city.name} />
      </div>
      <div className="city-card__info">
        <h3>{city.name}</h3>
        <p>{city.country}</p>
      </div>
    </article>
  );
}
