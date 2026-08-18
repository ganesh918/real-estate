import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Header.css';

export default function Header() {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <header className="header">
      <div className="header__inner">
        <div className="header__menu hover-fade">
          <img src="/icons/menu-icon.svg" alt="" width="24" height="24" />
          <span>Menu</span>
        </div>
        <Link to="/" className="header__logo">
          <img src="/icons/logo.svg" alt="Signature Homes" />
        </Link>
        <div className="header__contact">
          <div className="header__phone header__hide-mobile">+312 764 8976</div>
          <div className="header__email header__hide-tablet">contact@realestate.com</div>

          <div className="header__actions">
            <button type="button" className="header__icon-btn" aria-label="Search">
              <img src="/icons/search-icon.svg" alt="" width="24" height="24" />
            </button>

            {isAuthenticated && (
              <>
                <span className="header__actions-divider" aria-hidden="true" />
                <button
                  type="button"
                  className="header__icon-btn header__icon-btn--logout"
                  onClick={handleLogout}
                  aria-label="Sign out"
                >
                  <img src="/icons/logout-icon.svg" alt="" width="24" height="24" />
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
