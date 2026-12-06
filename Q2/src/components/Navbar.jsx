function Navbar({ links, activeSection, onSelectSection }) {
  return (
    <nav className="site-navbar">
      {links.map((link) => (
        <button
          key={link}
          type="button"
          className={activeSection === link ? "active" : ""}
          onClick={() => onSelectSection(link)}
        >
          {link}
        </button>
      ))}
    </nav>
  );
}

export default Navbar;
