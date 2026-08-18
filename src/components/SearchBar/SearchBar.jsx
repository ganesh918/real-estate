import { Fragment } from 'react';
import { searchFields } from '../../data/searchFields';
import './SearchBar.css';

export default function SearchBar() {
  return (
    <section className="search-section">
      <div className="search-bar">
        <div className="search-bar__fields">
          {searchFields.map((field, index) => (
            <Fragment key={field.id}>
              {index > 0 && <div className="search-field__divider" />}
              <div className="search-field">
                <div className="search-field__icon-wrap">
                  <img src={field.icon} alt="" width="30" height="30" />
                </div>
                <div className="search-field__text">
                  <span className="search-field__label">{field.label}</span>
                  <span className="search-field__value">{field.value}</span>
                </div>
              </div>
            </Fragment>
          ))}
        </div>
        <button className="search-bar__btn" type="button">
          <img src="/icons/search-btn-icon.svg" alt="" width="24" height="24" />
          Search
        </button>
      </div>
    </section>
  );
}
