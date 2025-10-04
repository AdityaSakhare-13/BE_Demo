// App.jsx: Main application component for the dashboard
import React, { useState } from 'react';
import './styles/styles.css'; // Import CSS for styling

// Navbar component to match the dashboard image
const Navbar = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false); // State for dropdown visibility
  const [isMenuOpen, setIsMenuOpen] = useState(false); // State for mobile menu visibility

  // Toggle dropdown on profile image click
  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  // Toggle mobile menu
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="Adi-navbar">
      {/* Logo and title section */}
      <div className="Adi-navbar-left">
        <div className="Adi-logo">PBA</div>
        <div className="Adi-title">Performance Based Appraisal System</div>
      </div>
      
      {/* Hamburger menu for mobile */}
      <div className={`Adi-hamburger ${isMenuOpen ? 'active' : ''}`} onClick={toggleMenu}>
        <span></span>
        <span></span>
        <span></span>
      </div>
      
      {/* Navigation menu */}
      <div className={`Adi-navbar-center ${isMenuOpen ? 'open' : ''}`}>
        <ul className="Adi-nav-menu">
          <li><a href="#dashboard" className="Adi-nav-link">Dashboard</a></li>
          <li><a href="#appraisal" className="Adi-nav-link">My Appraisal</a></li>
          <li><a href="#documents" className="Adi-nav-link">Documents</a></li>
          <li><a href="#reports" className="Adi-nav-link">Reports</a></li>
          <li><a href="#settings" className="Adi-nav-link">Settings</a></li>
        </ul>
      </div>
      
      {/* User profile section with dropdown */}
      <div className="Adi-navbar-right">
        <div className="Adi-user-profile" onClick={toggleDropdown}>
          <img src="/src/assets/Demon.jpg" alt="Profile" className="Adi-profile-image" />
          <span className="Adi-dropdown-arrow">▼</span>
          {isDropdownOpen && (
            <div className="Adi-dropdown-menu">
              <div className="Adi-dropdown-item">View Profile</div>
              <div className="Adi-dropdown-item">Logout</div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

// Main App component
const App = () => {
  return (
    <div className="Adi-app">
      <Navbar /> {/* Render the navbar */}
      <div className="content-wrapper">
        <aside className="sidebar">
          {/* Empty space for sidebar content (timeline and other content) */}
        </aside>
        <main className="Adi-main-content">
          {/* Placeholder for dashboard content */}
          <h1>Dashboard Content</h1>

        </main>
      </div>
    </div>
  );
};

export default App; // Export the App component
