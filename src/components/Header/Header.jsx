import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import './Header.css';

export default function Header({ className = '' }) {
  const { isAuthenticated, logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    if (menuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [menuOpen]);

  const handleLogout = () => {
    setMenuOpen(false);
    logout();
    showToast('You have been logged out successfully.', 'info');
    navigate('/login', { replace: true });
  };

  const handleSearch = () => {
    document.querySelector('.search-section')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  return (
    <header className={`header ${className}`.trim()}>
      <div className="header__inner">
        <div className="header__menu-wrap" ref={menuRef}>
          <button
            type="button"
            className={`header__menu hover-fade tap-scale ${menuOpen ? 'header__menu--open' : ''}`}
            onClick={toggleMenu}
            aria-expanded={menuOpen}
            aria-haspopup="true"
          >
            <img src="/icons/menu-icon.svg" alt="" width="24" height="24" />
            <span>Menu</span>
          </button>

          {menuOpen && isAuthenticated && (
            <div className="header__dropdown">
              <button type="button" className="header__dropdown-item" onClick={handleLogout}>
                Logout
              </button>
            </div>
          )}
        </div>

        <Link to="/" className="header__logo">
          <img src="/icons/logo.svg" alt="Signature Homes" />
        </Link>

        <div className="header__contact">
          <div className="header__phone header__hide-mobile">+312 764 8976</div>
          <div className="header__email header__hide-tablet">contact@realestate.com</div>

          <button
            type="button"
            className="header__search tap-scale"
            onClick={handleSearch}
            aria-label="Search"
          >
            <img src="/icons/search-icon.svg" alt="" width="24" height="24" />
          </button>
        </div>
      </div>
    </header>
  );
}
