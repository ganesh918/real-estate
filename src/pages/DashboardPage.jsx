import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AnimatedSection from '../components/common/AnimatedSection';
import './DashboardPage.css';

export default function DashboardPage() {
  const { user, logout } = useAuth();

  const stats = [
    { label: 'Saved Properties', value: '12' },
    { label: 'Scheduled Tours', value: '3' },
    { label: 'Agent Messages', value: '7' },
  ];

  return (
    <div className="dashboard page-enter">
      <header className="dashboard__header">
        <Link to="/" className="dashboard__logo">
          <img src="/icons/logo.svg" alt="Signature Homes" />
        </Link>
        <div className="dashboard__header-actions">
          <Link to="/" className="dashboard__link">Browse Homes</Link>
          <button type="button" className="dashboard__logout hover-glow" onClick={logout}>
            Sign Out
          </button>
        </div>
      </header>

      <main className="dashboard__main">
        <AnimatedSection animation="fade-up">
          <div className="dashboard__welcome">
            <span className="dashboard__eyebrow">Your Dashboard</span>
            <h1>Welcome, {user?.name?.split(' ')[0] || 'Guest'}</h1>
            <p>Manage your saved properties, tours, and agent conversations in one place.</p>
          </div>
        </AnimatedSection>

        <div className="dashboard__stats stagger-children">
          {stats.map((stat) => (
            <AnimatedSection key={stat.label} animation="scale" className="dashboard-stat hover-lift">
              <span className="dashboard-stat__value">{stat.value}</span>
              <span className="dashboard-stat__label">{stat.label}</span>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection animation="fade-up" delay={200}>
          <div className="dashboard__panel hover-lift">
            <h2>Recent Activity</h2>
            <ul className="dashboard__activity">
              <li>
                <span className="dashboard__activity-dot" />
                Saved <strong>Luxury Penthouse</strong> in New York
              </li>
              <li>
                <span className="dashboard__activity-dot" />
                Scheduled tour for <strong>Villa with Amazing View</strong>
              </li>
              <li>
                <span className="dashboard__activity-dot" />
                New message from <strong>Jane Cooper</strong>
              </li>
            </ul>
            <Link to="/" className="dashboard__cta hover-glow">
              Explore More Properties
            </Link>
          </div>
        </AnimatedSection>
      </main>
    </div>
  );
}
