import { Link } from 'react-router-dom';
import './AuthLayout.css';

export default function AuthLayout({ children, title, subtitle, alternateText, alternateLink, alternateLabel }) {
  return (
    <div className="auth-page page-enter">
      <div className="auth-page__bg">
        <div className="auth-page__bg-panel auth-page__bg-panel--left" />
        <div className="auth-page__bg-panel auth-page__bg-panel--right">
          <img src="/images/hero-bg.png" alt="" />
        </div>
        <div className="auth-page__bg-overlay" />
      </div>

      <div className="auth-page__content">
        <Link to="/" className="auth-page__logo">
          <img src="/icons/logo.svg" alt="Signature Homes" />
        </Link>

        <div className="auth-card hover-lift">
          <div className="auth-card__header">
            <span className="auth-card__eyebrow">Signature Homes</span>
            <h1>{title}</h1>
            {subtitle && <p>{subtitle}</p>}
          </div>

          {children}

          {alternateText && alternateLink && (
            <p className="auth-card__alternate">
              {alternateText}{' '}
              <Link to={alternateLink}>{alternateLabel}</Link>
            </p>
          )}
        </div>

        <Link to="/" className="auth-page__back">
          ← Back to home
        </Link>
      </div>
    </div>
  );
}
