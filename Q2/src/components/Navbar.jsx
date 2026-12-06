function Navbar({ setPage }) {
  return (
    <nav className="site-navbar">
      <button type="button" onClick={() => setPage("home")}>
        Home
      </button>
      <button type="button" onClick={() => setPage("about")}>
        About
      </button>
    </nav>
  );
}

export default Navbar;
