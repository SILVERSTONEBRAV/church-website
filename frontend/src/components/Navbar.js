import React, { useState, useEffect, useRef } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

const Navbar = ({ darkMode, toggleDarkMode, openSearch }) => {
  const memberToken = localStorage.getItem('memberToken');
  const memberName = localStorage.getItem('memberName');
  const navigate = useNavigate();

  // Track which dropdown is currently open
  const [openDropdown, setOpenDropdown] = useState(null);
  const navRef = useRef(null);

  const handleMemberLogout = () => {
    localStorage.removeItem('memberToken');
    localStorage.removeItem('memberName');
    localStorage.removeItem('memberEmail');
    navigate('/member-login');
  };

  // Toggle a specific dropdown
  const toggleDropdown = (dropdownName) => {
    setOpenDropdown(openDropdown === dropdownName ? null : dropdownName);
  };

  // Close all dropdowns
  const closeDropdowns = () => {
    setOpenDropdown(null);
    // Also close Bootstrap mobile menu
    const dropdowns = document.querySelectorAll('.navbar-collapse.show');
    dropdowns.forEach(dropdown => {
      dropdown.classList.remove('show');
    });
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <nav ref={navRef} className={`navbar navbar-expand-lg ${darkMode ? 'navbar-dark bg-dark' : 'navbar-dark'}`} style={{ backgroundColor: darkMode ? '#1a1a1a' : '#4B2E5A' }}>
      <div className="container">
        <NavLink className="navbar-brand fw-bold text-white" to="/">Christ the King Catholic Church</NavLink>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center">
            <li className="nav-item">
              <button
                className="btn btn-link nav-link text-white"
                onClick={openSearch}
                title="Search (Ctrl+K)"
              >
                🔍
              </button>
            </li>
            <li className="nav-item">
              <button
                className="btn btn-link nav-link text-white me-2"
                onClick={toggleDarkMode}
                title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
              >
                {darkMode ? '☀️' : '🌙'}
              </button>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link text-white" to="/" onClick={closeDropdowns}>Welcome</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link text-white" to="/about" onClick={closeDropdowns}>Our Parish</NavLink>
            </li>
            {/* Worship Dropdown */}
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle text-white"
                href="#"
                onClick={(e) => { e.preventDefault(); toggleDropdown('worship'); }}
                aria-expanded={openDropdown === 'worship'}
              >
                Worship
              </a>
              <ul className={`dropdown-menu ${openDropdown === 'worship' ? 'show' : ''} ${darkMode ? 'dropdown-menu-dark' : ''}`}>
                <li><NavLink className="dropdown-item" to="/events" onClick={closeDropdowns}>Gatherings</NavLink></li>
                <li><NavLink className="dropdown-item" to="/sermons" onClick={closeDropdowns}>Sermons</NavLink></li>
                <li><NavLink className="dropdown-item" to="/liturgical" onClick={closeDropdowns}>Liturgical Calendar</NavLink></li>
                <li><NavLink className="dropdown-item" to="/lectionary" onClick={closeDropdowns}>Readings</NavLink></li>
                <li><NavLink className="dropdown-item" to="/stream" onClick={closeDropdowns}>Worship Online</NavLink></li>
                <li><NavLink className="dropdown-item" to="/prayer" onClick={closeDropdowns}>Prayer</NavLink></li>
              </ul>
            </li>
            {/* Community Dropdown */}
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle text-white"
                href="#"
                onClick={(e) => { e.preventDefault(); toggleDropdown('community'); }}
                aria-expanded={openDropdown === 'community'}
              >
                Community
              </a>
              <ul className={`dropdown-menu ${openDropdown === 'community' ? 'show' : ''} ${darkMode ? 'dropdown-menu-dark' : ''}`}>
                <li><NavLink className="dropdown-item" to="/rotas" onClick={closeDropdowns}>Rotas</NavLink></li>
                <li><NavLink className="dropdown-item" to="/volunteer" onClick={closeDropdowns}>Volunteer</NavLink></li>
                <li><NavLink className="dropdown-item" to="/directory" onClick={closeDropdowns}>Directory</NavLink></li>
                <li><NavLink className="dropdown-item" to="/ministries" onClick={closeDropdowns}>Ministries</NavLink></li>
                <li><NavLink className="dropdown-item" to="/gallery" onClick={closeDropdowns}>Gallery</NavLink></li>
              </ul>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link text-white" to="/bible" onClick={closeDropdowns}>📖 Bible</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link text-white" to="/prayer-wall" onClick={closeDropdowns}>🙏 Prayer Wall</NavLink>
            </li>
            {/* Resources Dropdown */}
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle text-white"
                href="#"
                onClick={(e) => { e.preventDefault(); toggleDropdown('resources'); }}
                aria-expanded={openDropdown === 'resources'}
              >
                Resources
              </a>
              <ul className={`dropdown-menu ${openDropdown === 'resources' ? 'show' : ''} ${darkMode ? 'dropdown-menu-dark' : ''}`}>
                <li><NavLink className="dropdown-item" to="/verses" onClick={closeDropdowns}>Scripture</NavLink></li>
                <li><NavLink className="dropdown-item" to="/news" onClick={closeDropdowns}>News</NavLink></li>
                <li><NavLink className="dropdown-item" to="/give" onClick={closeDropdowns}>Give</NavLink></li>
                <li><NavLink className="dropdown-item" to="/donate" onClick={closeDropdowns}>💝 Donate</NavLink></li>
                <li><NavLink className="dropdown-item" to="/feedback" onClick={closeDropdowns}>Feedback</NavLink></li>
                <li><NavLink className="dropdown-item" to="/contact" onClick={closeDropdowns}>Reach Out</NavLink></li>
              </ul>
            </li>
            {/* Member Portal */}
            {memberToken ? (
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle text-warning"
                  href="#"
                  onClick={(e) => { e.preventDefault(); toggleDropdown('member'); }}
                  aria-expanded={openDropdown === 'member'}
                >
                  👤 {memberName?.split(' ')[0] || 'Member'}
                </a>
                <ul className={`dropdown-menu dropdown-menu-end ${openDropdown === 'member' ? 'show' : ''} ${darkMode ? 'dropdown-menu-dark' : ''}`}>
                  <li><NavLink className="dropdown-item" to="/member-dashboard" onClick={closeDropdowns}>My Dashboard</NavLink></li>
                  <li><hr className="dropdown-divider" /></li>
                  <li><button className="dropdown-item text-danger" onClick={() => { handleMemberLogout(); closeDropdowns(); }}>Logout</button></li>
                </ul>
              </li>
            ) : (
              <li className="nav-item">
                <NavLink className="nav-link text-warning" to="/member-login" onClick={closeDropdowns}>Member Portal</NavLink>
              </li>
            )}
            <li className="nav-item">
              <NavLink className="nav-link btn btn-outline-warning ms-2 px-3 text-white" to="/admin-login" onClick={closeDropdowns}>Admin</NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
