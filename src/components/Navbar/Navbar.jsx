import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { LogOut, Menu, X, Bell } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTo = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = `${import.meta.env.BASE_URL}#${id}`;
    }
  };

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar-inner">
        <Link to="/" className="navbar-logo">
          <h2>
            Medi-<span className="logo-accent logo-anim">8R</span>
          </h2>
        </Link>

        <div className={`navbar-links ${mobileOpen ? 'navbar-links--open' : ''}`}>
          <a href="#roles" onClick={(e) => handleScrollTo(e, 'roles')}>Roles</a>
          <a href="#process" onClick={(e) => handleScrollTo(e, 'process')}>How It Works</a>
          <a href="#brands" onClick={(e) => handleScrollTo(e, 'brands')}>Brands</a>
          <a href="#contact" onClick={(e) => handleScrollTo(e, 'contact')}>Contact</a>
          <div className="navbar-mobile-actions">
            {user ? (
              <button
                className="btn-skew btn-skew--outline"
                onClick={() => {
                  setMobileOpen(false);
                  logout();
                }}
              >
                <span>
                  <LogOut size={14} style={{ marginRight: '4px', verticalAlign: 'middle' }} />
                  Log Out
                </span>
              </button>
            ) : (
              <>
                <Link to="/login" onClick={() => setMobileOpen(false)}>
                  <button className="btn-skew btn-skew--outline">
                    <span>Log In</span>
                  </button>
                </Link>
                <Link to="/signup" onClick={() => setMobileOpen(false)}>
                  <button className="btn-skew btn-skew--cyan">
                    <span>Sign Up</span>
                  </button>
                </Link>
              </>
            )}
          </div>
        </div>

        <div className="navbar-actions">
          {user ? (
            <>
              <div className="navbar-notification-container">
                <button 
                  className="navbar-notification-btn" 
                  onClick={() => setShowNotifications(!showNotifications)}
                  aria-label="Notifications"
                >
                  <Bell size={20} />
                  <span className="navbar-notification-dot"></span>
                </button>
                {showNotifications && (
                  <div className="navbar-notification-dropdown glass-panel">
                    <div className="notification-header">Notifications</div>
                    <div className="notification-item">
                      <p>Welcome to our community of creators! Complete your profile to get matched.</p>
                    </div>
                  </div>
                )}
              </div>
              <span className="navbar-greeting">
                Hi, {user.name || user.email.split('@')[0]}
              </span>
              <button className="btn-skew btn-skew--outline" onClick={logout}>
                <span>
                  <LogOut size={14} style={{ marginRight: '4px', verticalAlign: 'middle' }} />
                  Log Out
                </span>
              </button>
            </>
          ) : (
            <>
              <Link to="/login">
                <button className="btn-skew btn-skew--outline">
                  <span>Log In</span>
                </button>
              </Link>
              <Link to="/signup">
                <button className="btn-skew btn-skew--cyan">
                  <span>Sign Up</span>
                </button>
              </Link>
            </>
          )}
        </div>

        <button
          className="navbar-hamburger"
          aria-label="Menu"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
