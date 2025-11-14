import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { Sun, Moon, Crown } from 'lucide-react';

const Header = () => {
  const { currentUser, logout, userProfile } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const handleLogout = async () => {
    try {
      await logout();
      setDropdownOpen(false);
    } catch (error) {
      console.error('Failed to log out', error);
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <header className="header">
      <div className="logo-section">
        <Link to="/" className="logo" style={{ textDecoration: 'none' }}>
          GrammarFix
        </Link>
        <span className="ai-tag">AI Powered</span>
      </div>
      
      <div className="header-buttons">
        {currentUser ? (
          <>
            <button className="theme-toggle-btn" onClick={toggleTheme}>
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <div className="profile-dropdown" ref={dropdownRef}>
              <div className="profile-section-container">
                <div 
                  className="profile-icon" 
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                >
                  {(currentUser.displayName || currentUser.email || 'U').charAt(0).toUpperCase()}
                </div>
                {userProfile?.isPro && (
                  <div className="pro-badge-mini">
                    <Crown size={14} />
                  </div>
                )}
              </div>
              
              {dropdownOpen && (
                <div className="dropdown-menu">
                  <div className="dropdown-header">
                    <div className="user-name">
                      {currentUser.displayName || currentUser.email}
                    </div>
                    <div className="user-email">
                      {currentUser.email}
                    </div>
                  </div>
                  <div className="dropdown-divider"></div>
                  <button className="dropdown-item" onClick={handleLogout}>
                    Logout
                  </button>
                </div>
              )}
            </div>
          </>
        ) : (
          <>
            <button className="theme-toggle-btn" onClick={toggleTheme}>
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <Link to="/pricing" className="btn btn-primary">
              Buy Pro
            </Link>
            <Link to="/signup" className="btn">
              Sign Up
            </Link>
          </>
        )}
      </div>
    </header>
  );
};

export default Header;
