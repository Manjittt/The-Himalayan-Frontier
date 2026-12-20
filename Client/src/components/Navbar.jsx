
import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const navigate = useNavigate();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "History", path: "/history" },
    { name: "Expeditions", path: "/expeditions" },
    { name: "Geography", path: "/geography" },
    { name: "People & Culture", path: "/people-culture" },
    { name: "Stories", path: "/stories" },
    { name: "Current Affairs", path: "/current-affairs" },
    { name: "Gallery", path: "/gallery" },
  ];

  const closeMenu = () => {
    setMenuOpen(false);
    setSearchOpen(false);
  };

  const toggleSearch = () => {
    setSearchOpen((previous) => !previous);
    setMenuOpen(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();

    const query = searchQuery.trim();

    if (!query) return;

    navigate(`/search?q=${encodeURIComponent(query)}`);

    setSearchQuery("");
    setSearchOpen(false);
    setMenuOpen(false);
  };

  const getNavClass = ({ isActive }) =>
    `navbar-link ${isActive ? "active" : ""}`;

  return (
    <header className="site-header">

      <nav className="navbar-container">

        {/* BRAND */}
        <NavLink
          to="/"
          className="navbar-brand"
          onClick={closeMenu}
        >
          <div className="navbar-logo-box">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPUhy5ea1mUvihq3-dFMpoYxXPM6qlev8zwxCf_qnzD7DTSUHk2lcC6aGR&s=10"
              alt="Himalayan Frontier emblem"
              className="navbar-logo"
            />
          </div>

          <div className="navbar-brand-text">
            <h1>THE HIMALAYAN FRONTIER</h1>
            <p>INDIA'S HIMALAYAN BORDERLANDS</p>
          </div>
        </NavLink>

        {/* DESKTOP NAVIGATION */}
        <div className="desktop-navigation">

          <ul className="navbar-links">
            {navLinks.map((link) => (
              <li key={link.path}>
                <NavLink
                  to={link.path}
                  end={link.path === "/"}
                  className={getNavClass}
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={toggleSearch}
            aria-label={searchOpen ? "Close search" : "Open search"}
            aria-expanded={searchOpen}
            className={`navbar-search-button ${
              searchOpen ? "search-active" : ""
            }`}
          >
            <i className={`bi ${searchOpen ? "bi-x-lg" : "bi-search"}`}></i>
          </button>

        </div>

        {/* MOBILE ACTIONS */}
        <div className="mobile-actions">

          <button
            type="button"
            onClick={toggleSearch}
            aria-label={searchOpen ? "Close search" : "Open search"}
            aria-expanded={searchOpen}
            className={`mobile-search-icon ${
              searchOpen ? "search-active" : ""
            }`}
          >
            <i className={`bi ${searchOpen ? "bi-x-lg" : "bi-search"}`}></i>
          </button>

          <button
            type="button"
            onClick={() => {
              setMenuOpen((previous) => !previous);
              setSearchOpen(false);
            }}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            className="mobile-menu-button"
          >
            <i className={`bi ${menuOpen ? "bi-x-lg" : "bi-list"}`}></i>
          </button>

        </div>

      </nav>

      {/* MOBILE NAVIGATION */}
      <div className={`mobile-navigation ${menuOpen ? "open" : ""}`}>

        <div className="mobile-menu-heading">
          <span>EXPLORE THE REPOSITORY</span>
          <span>MENU</span>
        </div>

        <ul className="mobile-navbar-links">
          {navLinks.map((link, index) => (
            <li key={link.path}>
              <NavLink
                to={link.path}
                end={link.path === "/"}
                onClick={closeMenu}
                className={getNavClass}
              >
                <span className="mobile-link-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                {link.name}

                <i className="bi bi-arrow-up-right"></i>
              </NavLink>
            </li>
          ))}
        </ul>

        <p className="mobile-menu-footer">
          THE HIMALAYAN FRONTIER · DIGITAL ARCHIVE
        </p>

      </div>

      {/* SEARCH PANEL */}
      <div className={`navbar-search-panel ${searchOpen ? "open" : ""}`}>

        <form onSubmit={handleSearch} className="navbar-search-form">

          <i className="bi bi-search"></i>

          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search history, geography, regions..."
            aria-label="Search the repository"
            autoFocus={searchOpen}
          />

          <button type="submit">SEARCH</button>

        </form>

      </div>

    </header>
  );
};

export default Navbar;
